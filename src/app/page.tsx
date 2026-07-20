// src/app/page.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900">
      {/* SECTION 1: Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold mb-6"
          >
            <span>⚡ Agentic Content Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight"
          >
            Intelligent Automation for Modern Content Workflows
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Empower your team with autonomous AI agents. Generate, analyze, and manage digital posts and items with full context memory.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex items-center justify-center gap-4"
          >
            <Link
              href="/explore"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md transition"
            >
              Explore Products
            </Link>
            <Link
              href="/blogs/add"
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-6 py-3.5 rounded-xl border border-slate-200 transition"
            >
              Create Item
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: Core Highlights */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-slate-900">Key Platform Highlights</h2>
          <p className="text-slate-600 text-sm mt-1">Built specifically for autonomous agentic integration.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold mb-4">🤖</div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Contextual Memory</h3>
            <p className="text-slate-600 text-sm">Agents retain state across user interactions for accurate reasoning and recommendations.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center font-bold mb-4">⚡</div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Instant Generation</h3>
            <p className="text-slate-600 text-sm">Automate product titles, pricing logic, and meta tags using pre-built LLM hooks.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-slate-100 text-slate-800 rounded-xl flex items-center justify-center font-bold mb-4">🔒</div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Role Guarding</h3>
            <p className="text-slate-600 text-sm">Protected route wrappers ensure safe item management and API token isolation.</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Live Statistics */}
      <section className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-extrabold text-indigo-600">99.8%</div>
              <div className="text-xs text-slate-500 font-medium uppercase mt-1">Agent Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-indigo-600">10k+</div>
              <div className="text-xs text-slate-500 font-medium uppercase mt-1">Items Generated</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-indigo-600">&lt; 200ms</div>
              <div className="text-xs text-slate-500 font-medium uppercase mt-1">API Latency</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-indigo-600">24/7</div>
              <div className="text-xs text-slate-500 font-medium uppercase mt-1">Uptime SLA</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Platform Workflow */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-slate-900">How It Works</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg mx-auto mb-4">1</div>
            <h4 className="font-bold text-slate-900">Sign Up & Connect</h4>
            <p className="text-slate-600 text-xs mt-2">Log in with Google or demo auth in seconds.</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg mx-auto mb-4">2</div>
            <h4 className="font-bold text-slate-900">Generate Content</h4>
            <p className="text-slate-600 text-xs mt-2">Use the embedded AI content engine to produce listings.</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg mx-auto mb-4">3</div>
            <h4 className="font-bold text-slate-900">Manage & Monitor</h4>
            <p className="text-slate-600 text-xs mt-2">Filter, sort, and manage items in real-time.</p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Frequently Asked Questions */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="border border-slate-200 rounded-xl p-4">
              <h3 className="font-semibold text-slate-900 text-sm">Which AI models power this platform?</h3>
              <p className="text-slate-600 text-xs mt-1">We support standard LLM connectors including OpenAI, Gemini, Claude, and Groq.</p>
            </div>
            <div className="border border-slate-200 rounded-xl p-4">
              <h3 className="font-semibold text-slate-900 text-sm">How is my data authenticated?</h3>
              <p className="text-slate-600 text-xs mt-1">Authentication is powered directly by Firebase Auth with token authorization on protected routes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Testimonials */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Loved by Engineers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-600 text-sm italic">&quot;The agent workflow integration shaved days off our full-stack prototype deployment.&quot;</p>
            <p className="text-slate-900 font-bold text-xs mt-4">— Alex Rivera, Senior Full Stack Dev</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-600 text-sm italic">&quot;Clean UI, light theme, and effortless Firebase integration out of the box.&quot;</p>
            <p className="text-slate-900 font-bold text-xs mt-4">— Sarah Chen, Tech Lead</p>
          </div>
        </div>
      </section>

      {/* SECTION 7: Call to Action (CTA) */}
      <section className="bg-indigo-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Build Agentic Applications?</h2>
          <p className="text-indigo-100 text-sm mb-8">Start exploring listings or add your own AI-generated items today.</p>
          <Link
            href="/explore"
            className="bg-white text-indigo-600 font-bold px-8 py-3.5 rounded-xl hover:bg-indigo-50 transition"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}