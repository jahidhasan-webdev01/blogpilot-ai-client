// src/app/items/add/page.tsx
"use client";

import { useState } from "react";
import { ProtectedRoute } from "@/context/AuthContext";
import { AIContentGenerator } from "@/components/ai/AIContentGenerator";
import { useRouter } from "next/navigation";

export default function AddItemPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    price: "",
    category: "Hardware",
    imageUrl: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Connect to Node.js backend POST route
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      router.push("/items/manage");
    }
  };

  return (
    <ProtectedRoute>
      <div className="max-w-3xl mx-auto py-10 px-4">
        <h1 className="text-2xl font-bold text-brand-dark mb-6">Add New Listing</h1>

        <AIContentGenerator
          onGenerated={(text) => setFormData((prev) => ({ ...prev, fullDescription: text }))}
        />

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full border rounded-lg p-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Short Description</label>
            <input
              type="text"
              required
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              className="w-full border rounded-lg p-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Description</label>
            <textarea
              rows={4}
              required
              value={formData.fullDescription}
              onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
              className="w-full border rounded-lg p-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Price ($)</label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full border rounded-lg p-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full border rounded-lg p-2.5 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-primary hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition"
          >
            Create Item
          </button>
        </form>
      </div>
    </ProtectedRoute>
  );
}