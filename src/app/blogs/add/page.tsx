// src/app/blogs/add/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBlog, generateAIBlog } from "@/lib/api/blogs";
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

  // Main Form Data
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    content: "",
    category: "Technology",
    image: "",
  });

  // AI Generator Panel States
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiPayload, setAiPayload] = useState({
    topic: "",
    category: "Technology",
    tone: "Professional",
    length: "Medium (~800 words)",
  });

  // Helper to parse Groq raw response text into individual fields
  const parseAIResponse = (text: string) => {
    let title = "";
    let shortDescription = "";
    let content = "";

    const titleMatch = text.match(
      /Title:\s*([\s\S]*?)(?=\n\n|\nShort Description:|$)/
    );

    const descMatch = text.match(
      /Short Description:\s*([\s\S]*?)(?=\n\n|\nContent:|$)/
    );
    const contentMatch = text.match(/Content:\s*([\s\S]*)/);

    if (titleMatch) title = titleMatch[1].trim();
    if (descMatch) shortDescription = descMatch[1].trim();
    if (contentMatch) content = contentMatch[1].trim();

    // Fallback if parsing tags are missing
    if (!title && !shortDescription && !content) {
      content = text.trim();
    }

    return { title, shortDescription, content };
  };

  // Handle AI Generation
  const handleAIGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPayload.topic.trim()) {
      setError("Please enter a topic for AI generation.");
      return;
    }

    setAiLoading(true);
    setError(null);

    const rawAIResponse = await generateAIBlog(aiPayload);

    setAiLoading(false);

    if (rawAIResponse) {
      const parsed = parseAIResponse(rawAIResponse);
      setFormData((prev) => ({
        ...prev,
        title: parsed.title || prev.title,
        shortDescription: parsed.shortDescription || prev.shortDescription,
        content: parsed.content || prev.content,
        category: aiPayload.category,
      }));
      setShowAIPanel(false); // Close panel after auto-filling
    } else {
      setError("Failed to generate content with AI. Please try again.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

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
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Add New Post</h1>
          <p className="text-slate-500 text-sm mt-1">
            Publish an article manually or generate it using AI.
          </p>
        </div>

        {/* AI Toggle Button */}
        <button
          type="button"
          onClick={() => setShowAIPanel(!showAIPanel)}
          className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-600 hover:bg-indigo-100 font-semibold px-4 py-2.5 rounded-xl text-xs transition"
        >
          <span>⚡</span> {showAIPanel ? "Close AI Generator" : "Generate with AI"}
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Collapsible AI Generator Drawer */}
      {showAIPanel && (
        <form
          onSubmit={handleAIGenerate}
          className="mb-8 bg-slate-900 text-white p-6 rounded-2xl space-y-4 shadow-lg border border-slate-800"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
              <span>⚡</span> AI Blog Creator
            </h2>
            <span className="text-xs text-slate-400">Powered by Groq Llama-3.3</span>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Topic / Prompt
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Why MERN Stack is ideal for modern scalable web applications"
              value={aiPayload.topic}
              onChange={(e) => setAiPayload({ ...aiPayload, topic: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Category
              </label>
              <select
                value={aiPayload.category}
                onChange={(e) => setAiPayload({ ...aiPayload, category: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
              >
                <option value="Technology">Technology</option>
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="AI">AI</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Tone
              </label>
              <select
                value={aiPayload.tone}
                onChange={(e) => setAiPayload({ ...aiPayload, tone: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
              >
                <option value="Professional">Professional</option>
                <option value="Conversational">Conversational</option>
                <option value="Technical">Technical</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Length
              </label>
              <select
                value={aiPayload.length}
                onChange={(e) => setAiPayload({ ...aiPayload, length: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
              >
                <option value="Short (~400 words)">Short (~400 words)</option>
                <option value="Medium (~800 words)">Medium (~800 words)</option>
                <option value="Comprehensive (~1200 words)">Comprehensive (~1200 words)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={aiLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-xl transition disabled:opacity-50 text-sm flex justify-center items-center gap-2"
          >
            {aiLoading ? (
              <>
                <span className="animate-spin">⚡</span> Generating Draft...
              </>
            ) : (
              "Generate & Autofill Form"
            )}
          </button>
        </form>
      )}

      {/* Main Blog Creation Form */}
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
            rows={8}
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