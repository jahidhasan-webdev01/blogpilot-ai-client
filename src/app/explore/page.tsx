// src/app/explore/page.tsx
"use client";

import { useState, useEffect } from "react";
import { BlogCard, IBlogData } from "@/components/ui/BlogCard";
import { fetchBlogCategories, fetchBlogs } from "@/lib/api/blogs";

export default function ExplorePage() {
  const [blogs, setBlogs] = useState<IBlogData[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter & Pagination States
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("desc");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 8;

  // 1. Fetch categories on mount
  useEffect(() => {
    async function loadCategories() {
      const cats = await fetchBlogCategories();
      setCategories(cats);
    }
    loadCategories();
  }, []);

  // 2. Fetch blogs on state change with debounce
  useEffect(() => {
    async function loadBlogs() {
      setLoading(true);
      const result = await fetchBlogs({
        search,
        category: selectedCategory,
        sort: sortOrder,
        page,
        limit,
      });

      setBlogs(result.blogs);
      setTotalPages(result.totalPages);
      setLoading(false);
    }

    const timer = setTimeout(() => {
      loadBlogs();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, selectedCategory, sortOrder, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Explore AI Blogs</h1>
        <p className="text-slate-500 text-sm mt-1">
          Discover articles, tutorials, and AI-generated content workflows.
        </p>
      </div>

      {/* Control Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
        <input
          type="text"
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full md:w-1/3 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 bg-slate-50 outline-none focus:bg-white focus:border-indigo-600 transition"
        />

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-semibold text-slate-500">Category:</span>
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setPage(1);
            }}
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm bg-slate-50 text-slate-800 outline-none focus:bg-white focus:border-indigo-600 transition"
          >
            <option value="All">All Categories</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-semibold text-slate-500">Sort By:</span>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm bg-slate-50 text-slate-800 outline-none focus:bg-white focus:border-indigo-600 transition"
          >
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Blog Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-80 bg-slate-200 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <p className="text-slate-500 text-sm">No blogs found matching your criteria.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 disabled:opacity-50 hover:bg-slate-50 transition"
              >
                Previous
              </button>
              <span className="text-xs font-medium text-slate-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 disabled:opacity-50 hover:bg-slate-50 transition"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}