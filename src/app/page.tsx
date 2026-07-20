// src/app/page.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-brand-light min-h-screen text-slate-900">
      {/* Hero Section (60-70% height) */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-brand-primary text-xs font-semibold mb-6"
          >
            <span>✨ Agentic AI Content Engine</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight"
          >
            Automate Content & Web Workflows with <span className="text-brand-primary">BlogPilot AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Empower your full-stack platform with autonomous AI agents. Generate, analyze, and manage digital items seamlessly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex items-center justify-center gap-4"
          >
            <Link
              href="/explore"
              className="bg-brand-primary hover:bg-indigo-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md transition"
            >
              Explore Platform
            </Link>
            <Link
              href="/login"
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-6 py-3.5 rounded-xl border border-slate-200 transition"
            >
              Get Started
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Overview Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-slate-900">Built for Modern AI Workflows</h2>
          <p className="text-slate-600 text-sm mt-2">Everything you need to integrate agentic decision making.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-indigo-50 text-brand-primary rounded-xl flex items-center justify-center font-bold mb-4">🤖</div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Autonomous Assistants</h3>
            <p className="text-slate-600 text-sm">Context-aware conversational agents equipped with full memory and follow-up capabilities.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-teal-50 text-brand-secondary rounded-xl flex items-center justify-center font-bold mb-4">⚡</div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Smart Auto Generation</h3>
            <p className="text-slate-600 text-sm">Generate structured item metadata, descriptions, and tag recommendations on the fly.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-slate-100 text-slate-800 rounded-xl flex items-center justify-center font-bold mb-4">🔒</div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Secure Firebase Auth</h3>
            <p className="text-slate-600 text-sm">Instant access with Google single sign-on and full protected route management.</p>
          </div>
        </div>
      </section>
    </div>
  );
}