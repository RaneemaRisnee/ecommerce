const asyncHandler = require("express-async-handler");
const Stripe = require("stripe");
const Order = require("../models/Order");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// @desc  Create a Stripe Checkout session for an existing order
// @route POST /api/payments/create-checkout-session
const createCheckoutSession = asyncHandler(async (req, res) => {
  const { orderId } = req.body;

  const order = await Order.findById(orderId);
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  if (order.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized");
  }

  const line_items = order.items.map((item) => ({
    price_data: {
      currency: "usd",
      product_data: { name: item.name, images: item.image ? [item.image] : [] },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: item.qty,
  }));

  if (order.shippingPrice > 0) {
    line_items.push({
      price_data: {
        currency: "usd",
        product_data: { name: "Shipping" },
        unit_amount: Math.round(order.shippingPrice * 100),
      },
      quantity: 1,
    });
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items,
    success_url: `${process.env.CLIENT_URL}/order/${order._id}?success=true`,
    cancel_url: `${process.env.CLIENT_URL}/order/${order._id}?canceled=true`,
    metadata: { orderId: order._id.toString() },
  });

  res.json({ url: session.url });
});

// @desc  Stripe webhook to mark order as paid
// @route POST /api/payments/webhook
// NOTE: this route must use express.raw() body parsing, configured in server.js
const stripeWebhook = asyncHandler(async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata.orderId;

    const order = await Order.findById(orderId);
    if (order && !order.isPaid) {
      order.isPaid = true;
      order.paidAt = Date.now();
      order.status = "processing";
      order.paymentResult = {
        id: session.id,
        status: session.payment_status,
        email: session.customer_details?.email,
      };
      await order.save();
    }
  }

  res.json({ received: true });
});

module.exports = { createCheckoutSession, stripeWebhook };