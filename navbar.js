"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, User, Search, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const submitSearch = (e) => {
    e.preventDefault();
    router.push(`/?keyword=${encodeURIComponent(query)}`);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-brand-600">
          Nova<span className="text-gray-900">Store</span>
        </Link>

        <form onSubmit={submitSearch} className="hidden flex-1 max-w-md md:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="input-field pl-9"
            />
          </div>
        </form>

        <div className="hidden items-center gap-5 md:flex">
          {user ? (
            <div className="group relative">
              <button className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-brand-600">
                <User className="h-5 w-5" /> {user.name.split(" ")[0]}
              </button>
              <div className="invisible absolute right-0 mt-2 w-44 rounded-lg border border-gray-200 bg-white py-1.5 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                <Link href="/account/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">My Orders</Link>
                {user.role === "admin" && (
                  <Link href="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Admin Dashboard</Link>
                )}
                <button onClick={logout} className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50">Logout</button>
              </div>
            </div>
          ) : (
            <Link href="/login" className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-brand-600">
              <User className="h-5 w-5" /> Login
            </Link>
          )}

          <Link href="/cart" className="relative flex items-center text-gray-700 hover:text-brand-600">
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gray-200 bg-white p-4 md:hidden">
          <form onSubmit={submitSearch} className="mb-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="input-field"
            />
          </form>
          <div className="flex flex-col gap-3 text-sm font-medium text-gray-700">
            <Link href="/cart" onClick={() => setOpen(false)}>Cart ({itemCount})</Link>
            {user ? (
              <>
                <Link href="/account/orders" onClick={() => setOpen(false)}>My Orders</Link>
                {user.role === "admin" && <Link href="/admin" onClick={() => setOpen(false)}>Admin Dashboard</Link>}
                <button onClick={logout} className="text-left text-red-600">Logout</button>
              </>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}