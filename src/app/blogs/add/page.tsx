// src/app/blogs/add/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createBlog } from "@/lib/api/blogs";
import { useAuth, ProtectedRoute } from "@/context/AuthContext";

export default function AddBlogPage() {
  return (
    <ProtectedRoute>
      <AddBlogForm />
    </ProtectedRoute>
  );
}

function AddBlogForm() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    content: "",
    category: "Technology",
    image: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Creates blog and automatically sends Firebase JWT Token
    const success = await createBlog(formData);

    setLoading(false);

    if (success) {
      router.push("/explore");
    } else {
      setError("Failed to create post. Unauthorized or backend error.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Add New Post</h1>
        <p className="text-slate-500 text-sm mt-1">Publish an article securely with your logged-in session.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Title
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 bg-slate-50 outline-none focus:bg-white focus:border-indigo-600 transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 bg-slate-50 outline-none focus:bg-white focus:border-indigo-600 transition"
            >
              <option value="Technology">Technology</option>
              <option value="Development">Development</option>
              <option value="Design">Design</option>
              <option value="AI">AI</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Verified Author (Auto-Detected)
            </label>
            <input
              type="text"
              disabled
              value={user?.email || ""}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-400 bg-slate-100 cursor-not-allowed font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Cover Image URL
          </label>
          <input
            type="url"
            required
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 bg-slate-50 outline-none focus:bg-white focus:border-indigo-600 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Short Description
          </label>
          <textarea
            required
            rows={2}
            value={formData.shortDescription}
            onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 bg-slate-50 outline-none focus:bg-white focus:border-indigo-600 transition resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Full Content
          </label>
          <textarea
            required
            rows={6}
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 bg-slate-50 outline-none focus:bg-white focus:border-indigo-600 transition"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50 text-sm cursor-pointer"
        >
          {loading ? "Publishing..." : "Publish Blog Post"}
        </button>
      </form>
    </div>
  );
}