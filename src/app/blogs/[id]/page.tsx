// src/app/blogs/[id]/page.tsx
"use client";

import { useEffect, useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchBlogById } from "@/lib/api/blogs";
import { IBlogData } from "@/components/ui/BlogCard";

export default function BlogDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [blog, setBlog] = useState<IBlogData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBlog() {
      setLoading(true);
      const data = await fetchBlogById(resolvedParams.id);
      setBlog(data);
      setLoading(false);
    }
    loadBlog();
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-28 mb-6"></div>
        <div className="h-8 bg-slate-200 rounded-lg w-3/4 mb-4"></div>
        <div className="h-4 bg-slate-200 rounded w-1/4 mb-8"></div>
        <div className="h-96 bg-slate-200 rounded-2xl w-full mb-8"></div>
        <div className="space-y-3">
          <div className="h-4 bg-slate-200 rounded w-full"></div>
          <div className="h-4 bg-slate-200 rounded w-5/6"></div>
          <div className="h-4 bg-slate-200 rounded w-4/6"></div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Blog Not Found</h2>
        <p className="text-slate-500 mb-6">The article you are looking for does not exist or was removed.</p>
        <Link
          href="/explore"
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition"
        >
          ← Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <div className="mb-8">
        <Link
          href="/explore"
          className="text-sm text-slate-500 hover:text-indigo-600 font-medium inline-flex items-center gap-1 transition"
        >
          ← Back to Explore
        </Link>
      </div>

      {/* Post Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-wider">
            {blog.category || "Technology"}
          </span>
          {blog.createdAt && (
            <span className="text-xs text-slate-400">
              {new Date(blog.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          {blog.title}
        </h1>

        <p className="text-lg text-slate-600 leading-relaxed mb-6">
          {blog.shortDescription}
        </p>

        {blog.authorEmail && (
          <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
              {blog.authorEmail.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-xs text-slate-400">Written by</p>
              <p className="text-sm font-semibold text-slate-800">{blog.authorEmail}</p>
            </div>
          </div>
        )}
      </header>

      {/* Image Banner */}
      {blog.image && (
        <div className="relative w-full h-80 sm:h-[420px] rounded-2xl overflow-hidden mb-10 shadow-sm border border-slate-100">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-4">
        {blog.content ? (
          <p className="whitespace-pre-line text-base sm:text-lg">{blog.content}</p>
        ) : (
          <p className="text-slate-500 italic">No content available for this post.</p>
        )}
      </div>
    </article>
  );
}