// src/components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-indigo-600 flex items-center gap-2">
          <span>⚡ BlogPilot AI</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <Link href="/" className="text-slate-700 hover:text-indigo-600 transition-colors">
            Home
          </Link>
          <Link href="/explore" className="text-slate-700 hover:text-indigo-600 transition-colors">
            Explore
          </Link>
          <Link href="/about" className="text-slate-700 hover:text-indigo-600 transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-slate-700 hover:text-indigo-600 transition-colors">
            Contact
          </Link>

          {user && (
            <>
              <Link href="/blogs/add" className="text-slate-700 hover:text-indigo-600 transition-colors">
                Add Blog
              </Link>
              <Link href="/blogs/manage" className="text-slate-700 hover:text-indigo-600 transition-colors">
                Manage Blogs
              </Link>
            </>
          )}

          {user ? (
            <div className="flex items-center gap-4 border-l border-slate-200 pl-4">
              <span className="text-xs text-slate-600 font-medium">{user.email}</span>
              <button
                onClick={() => logout()}
                className="bg-red-50 hover:bg-red-100 text-red-600 font-medium px-3 py-1.5 rounded-lg text-xs transition border border-red-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-xl shadow-sm transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button className="md:hidden text-slate-700 text-xl" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pt-2 pb-4 space-y-2 border-t border-slate-200 shadow-lg">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-slate-700 font-medium"
          >
            Home
          </Link>
          <Link
            href="/explore"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-slate-700 font-medium"
          >
            Explore
          </Link>
          <Link
            href="/about"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-slate-700 font-medium"
          >
            About
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-slate-700 font-medium"
          >
            Contact
          </Link>

          {user && (
            <>
              <Link
                href="/blogs/add"
                onClick={() => setIsOpen(false)}
                className="block py-2 text-slate-700 font-medium"
              >
                Add Blog
              </Link>
              <Link
                href="/blogs/manage"
                onClick={() => setIsOpen(false)}
                className="block py-2 text-slate-700 font-medium"
              >
                Manage Blogs
              </Link>
              <button
                onClick={() => {
                  setIsOpen(false);
                  logout();
                }}
                className="block py-2 text-red-600 font-medium w-full text-left"
              >
                Logout
              </button>
            </>
          )}

          {!user && (
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block py-2 text-indigo-600 font-bold"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};