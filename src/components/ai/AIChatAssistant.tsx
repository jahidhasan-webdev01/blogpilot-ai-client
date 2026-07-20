// src/components/ai/AIChatAssistant.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface Message {
  sender: "user" | "ai";
  text: string;
}

export const AIChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: "ai", text: "Hello! I am your AI Co-Pilot. How can I assist you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (queryText?: string) => {
    const query = queryText || input;
    if (!query.trim()) return;

    const newMessages = [...messages, { sender: "user", text: query } as Message];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: query, history: newMessages }),
      });
      const data = await res.json();
      setMessages([...newMessages, { sender: "ai", text: data.reply }]);
    } catch {
      setMessages([...newMessages, { sender: "ai", text: "Unable to process request right now." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-brand-primary hover:bg-indigo-700 text-white rounded-full p-4 shadow-lg flex items-center gap-2 font-medium transition"
        >
          <span>🤖 AI Assistant</span>
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-xl border border-slate-200 w-80 sm:w-96 h-[480px] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-slate-50 text-slate-800 p-4 border-b border-slate-200 flex justify-between items-center">
            <span className="font-semibold text-sm flex items-center gap-2 text-brand-primary">
              ⚡ Agentic Assistant
            </span>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-700">
              ✕
            </button>
          </div>

          {/* Messages area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-brand-light">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[80%] p-3 rounded-xl text-sm leading-relaxed ${
                  m.sender === "user"
                    ? "bg-brand-primary text-white ml-auto"
                    : "bg-white border border-slate-200 text-slate-800 shadow-sm"
                }`}
              >
                {m.text}
              </div>
            ))}
            {isTyping && <div className="text-xs text-slate-400 animate-pulse">AI is thinking...</div>}
          </div>

          {/* Quick Prompts */}
          <div className="p-2 bg-white border-t border-slate-100 flex gap-1 overflow-x-auto text-xs">
            <button
              onClick={() => handleSend("What can this platform do?")}
              className="bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md text-slate-700 whitespace-nowrap transition"
            >
              What can this platform do?
            </button>
          </div>

          {/* Input field */}
          <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask anything..."
              className="flex-1 border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-brand-primary"
            />
            <button
              onClick={() => handleSend()}
              className="bg-brand-primary text-white px-3 py-1.5 rounded-lg text-sm hover:bg-indigo-700 font-medium transition"
            >
              Send
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};