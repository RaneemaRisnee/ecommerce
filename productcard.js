"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    if (product.stock <= 0) return;
    addItem(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link href={`/product/${product.slug || product._id}`} className="card group overflow-hidden transition hover:shadow-md">
      <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
        {product.images?.[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        )}
        {product.compareAtPrice > product.price && (
          <span className="absolute left-2 top-2 rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
            SALE
          </span>
        )}
        {product.stock <= 0 && (
          <span className="absolute right-2 top-2 rounded-full bg-gray-800 px-2 py-0.5 text-xs font-bold text-white">
            Out of stock
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-400">{product.category}</p>
        <h3 className="mb-1 line-clamp-1 font-semibold text-gray-900">{product.name}</h3>
        <div className="mb-2 flex items-center gap-1 text-xs text-gray-500">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {product.rating?.toFixed(1) || "New"} ({product.numReviews || 0})
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-gray-900">${product.price?.toFixed(2)}</span>
            {product.compareAtPrice > product.price && (
              <span className="text-xs text-gray-400 line-through">${product.compareAtPrice.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className="rounded-full bg-brand-50 p-2 text-brand-600 transition hover:bg-brand-500 hover:text-white disabled:opacity-40"
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Link>
  );
}