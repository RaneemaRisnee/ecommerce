"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Star, Loader2, Minus, Plus } from "lucide-react";
import api from "@/lib/api";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    setLoading(true);
    api
      .get(`/products/${id}`)
      .then(({ data }) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-brand-500" />
      </div>
    );
  }

  if (!product) {
    return <p className="py-24 text-center text-gray-500">Product not found.</p>;
  }

  const handleAddToCart = () => {
    addItem(product, qty);
    toast.success(`${qty} x ${product.name} added to cart`);
  };

  return (
    <div className="container-page py-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
          {product.images?.[0] && (
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
          )}
        </div>

        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-brand-600">{product.category}</p>
          <h1 className="mb-3 text-3xl font-extrabold text-gray-900">{product.name}</h1>
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {product.rating?.toFixed(1) || "New"} · {product.numReviews} reviews
          </div>

          <div className="mb-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.compareAtPrice > product.price && (
              <span className="text-lg text-gray-400 line-through">${product.compareAtPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="mb-6 leading-relaxed text-gray-600">{product.description}</p>

          <p className={`mb-6 text-sm font-medium ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>

          {product.stock > 0 && (
            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-lg border border-gray-300">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3"><Minus className="h-4 w-4" /></button>
                <span className="w-10 text-center font-medium">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="p-3"><Plus className="h-4 w-4" /></button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex-1">Add to Cart</button>
            </div>
          )}
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Customer Reviews</h2>
          <div className="space-y-4">
            {product.reviews.map((r, idx) => (
              <div key={idx} className="card p-4">
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-semibold">{r.name}</span>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}