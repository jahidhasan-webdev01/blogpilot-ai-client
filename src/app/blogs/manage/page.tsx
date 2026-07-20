"use client";

import { useState, useEffect } from "react";
import { ProtectedRoute } from "@/context/AuthContext";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

interface IBlog {
  _id: string;
  title: string;
  category: string;
  shortDescription: string;
  createdAt: string;
}

export default function ManageBlogsPage() {
  const [blogs, setBlogs] = useState<IBlog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for Firebase Auth initialization
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        await fetchMyBlogs(user);
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const fetchMyBlogs = async (currentUser = auth.currentUser) => {
    try {
      setLoading(true);
      if (!currentUser) return;

      const token = await currentUser.getIdToken();
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const res = await fetch(`${baseUrl}/api/blogs/my-blogs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const resData = await res.json();
        // Handle both response shapes safely
        if (resData.success && resData.data?.blogs) {
          setBlogs(resData.data.blogs);
        } else if (resData.success && Array.isArray(resData.data)) {
          setBlogs(resData.data);
        }
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;

    try {
      const currentUser = auth.currentUser;
      if (!currentUser) return;

      const token = await currentUser.getIdToken();
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const res = await fetch(`${baseUrl}/api/blogs/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setBlogs((prev) => prev.filter((blog) => blog._id !== id));
      } else {
        alert(data.message || "Failed to delete blog.");
      }
    } catch {
      alert("Failed to delete blog.");
    }
  };

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Manage Blogs</h1>
            <p className="text-slate-500 text-sm">
              View, manage, and delete your published blog posts.
            </p>
          </div>
        </div>

        {/* Blogs Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold">
                <th className="p-4">Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-400">
                    Loading your blogs...
                  </td>
                </tr>
              ) : blogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-400">
                    No blogs found. Write your first blog post!
                  </td>
                </tr>
              ) : (
                blogs.map((blog) => (
                  <tr key={blog._id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-semibold text-slate-900 max-w-xs truncate">
                      {blog.title}
                    </td>
                    <td className="p-4">
                      <span className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-medium">
                        {blog.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500 text-xs">
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <Link
                        href={`/blogs/${blog._id}`}
                        className="inline-block bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-3 py-1.5 rounded-lg text-xs transition"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => handleDelete(blog._id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-3 py-1.5 rounded-lg text-xs transition border border-red-200"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </ProtectedRoute>
  );
}