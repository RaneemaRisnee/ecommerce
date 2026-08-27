// Run with: npm run seed
// Populates the database with an admin user and sample products.
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");

const products = [
  {
    name: "Wireless Noise-Cancelling Headphones",
    slug: "wireless-noise-cancelling-headphones",
    description: "Over-ear headphones with active noise cancellation and 30-hour battery life.",
    price: 129.99,
    compareAtPrice: 179.99,
    category: "Electronics",
    brand: "SoundCore",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"],
    stock: 50,
    sku: "SKU-HEAD-001",
    isFeatured: true,
  },
  {
    name: "Minimalist Leather Backpack",
    slug: "minimalist-leather-backpack",
    description: "Handcrafted full-grain leather backpack with padded laptop compartment.",
    price: 89.5,
    category: "Bags",
    brand: "Urbanite",
    images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"],
    stock: 30,
    sku: "SKU-BAG-002",
    isFeatured: true,
  },
  {
    name: "Smart Fitness Watch",
    slug: "smart-fitness-watch",
    description: "Track heart rate, sleep, and workouts with a 7-day battery life.",
    price: 59.99,
    category: "Electronics",
    brand: "PulseFit",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"],
    stock: 80,
    sku: "SKU-WATCH-003",
    isFeatured: true,
  },
  {
    name: "Organic Cotton T-Shirt",
    slug: "organic-cotton-t-shirt",
    description: "Soft, breathable, and sustainably made 100% organic cotton t-shirt.",
    price: 24.0,
    category: "Apparel",
    brand: "EcoWear",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"],
    stock: 120,
    sku: "SKU-SHIRT-004",
  },
  {
    name: "Ceramic Pour-Over Coffee Set",
    slug: "ceramic-pour-over-coffee-set",
    description: "Hand-glazed ceramic dripper and carafe set for the perfect pour-over.",
    price: 42.75,
    category: "Home",
    brand: "Brewline",
    images: ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"],
    stock: 40,
    sku: "SKU-COFFEE-005",
  },
  {
    name: "Portable Bluetooth Speaker",
    slug: "portable-bluetooth-speaker",
    description: "Waterproof speaker with 360-degree sound and 12-hour playtime.",
    price: 45.0,
    category: "Electronics",
    brand: "SoundCore",
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"],
    stock: 65,
    sku: "SKU-SPEAK-006",
    isFeatured: true,
  },
];

const seed = async () => {
  await connectDB();

  await Product.deleteMany();
  await User.deleteMany({ email: "admin@example.com" });

  await Product.insertMany(products);

  await User.create({
    name: "Admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  });

  console.log("Seed data inserted: 6 products + 1 admin user (admin@example.com / admin123)");
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});