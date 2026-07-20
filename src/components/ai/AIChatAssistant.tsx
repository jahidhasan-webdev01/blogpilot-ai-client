"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface Message {
  sender: "user" | "ai";
  text: string;
}

interface AIChatAssistantProps {
  blog?: string;
  isBlogMode?: boolean;
}

export const AIChatAssistant = ({
  blog,
  isBlogMode = false,
}: AIChatAssistantProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: isBlogMode
        ? "Hi! I can help rewrite, improve, summarize, or optimize your blog."
        : "Hello! I am your Agentic AI Co-Pilot. How can I assist you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (queryText?: string) => {
    const query = queryText || input;

    if (!query.trim()) return;

    const newMessages = [
      ...messages,
      {
        sender: "user",
        text: query,
      } as Message,
    ];

    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    try {
      const payload = isBlogMode
        ? {
            blog,
            message: query,
          }
        : {
            message: query,
            history: newMessages,
            context:
              typeof window !== "undefined"
                ? window.location.pathname
                : "unknown",
          };

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/ai/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      const reply =
        data.data ||
        data.reply ||
        "Sorry, I couldn't generate a response.";

      setMessages([
        ...newMessages,
        {
          sender: "ai",
          text: reply,
        },
      ]);
    } catch (error) {
      setMessages([
        ...newMessages,
        {
          sender: "ai",
          text: "Unable to process request right now.",
        },
      ]);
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
          <div className="bg-slate-50 border-b border-slate-200 p-4 flex justify-between items-center">
            <span className="font-semibold text-sm text-brand-primary">
              ⚡ {isBlogMode ? "Blog Assistant" : "Agentic Assistant"}
            </span>

            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-700"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-3">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[80%] rounded-xl p-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  message.sender === "user"
                    ? "bg-indigo-600 text-white ml-auto"
                    : "bg-gray-100 border border-gray-200 text-gray-800"
                }`}
              >
                {message.text}
              </div>
            ))}

            {isTyping && (
              <div className="text-xs text-slate-400 animate-pulse">
                AI is thinking...
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="p-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto">
            {isBlogMode ? (
              <>
                <button
                  onClick={() =>
                    handleSend("Make this blog beginner friendly.")
                  }
                  className="bg-slate-100 hover:bg-slate-200 rounded-md px-3 py-1 text-xs whitespace-nowrap"
                >
                  Beginner Friendly
                </button>

                <button
                  onClick={() => handleSend("Improve SEO.")}
                  className="bg-slate-100 hover:bg-slate-200 rounded-md px-3 py-1 text-xs whitespace-nowrap"
                >
                  SEO
                </button>

                <button
                  onClick={() => handleSend("Make it professional.")}
                  className="bg-slate-100 hover:bg-slate-200 rounded-md px-3 py-1 text-xs whitespace-nowrap"
                >
                  Professional
                </button>

                <button
                  onClick={() => handleSend("Shorten this blog.")}
                  className="bg-slate-100 hover:bg-slate-200 rounded-md px-3 py-1 text-xs whitespace-nowrap"
                >
                  Shorten
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() =>
                    handleSend("What can I do on this platform?")
                  }
                  className="bg-slate-100 hover:bg-slate-200 rounded-md px-3 py-1 text-xs whitespace-nowrap"
                >
                  Platform Guide
                </button>

                <button
                  onClick={() =>
                    handleSend("Help me draft a blog post.")
                  }
                  className="bg-slate-100 hover:bg-slate-200 rounded-md px-3 py-1 text-xs whitespace-nowrap"
                >
                  Write Blog
                </button>
              </>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-200 bg-white flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={
                isBlogMode
                  ? "Ask how to improve the blog..."
                  : "Ask me anything..."
              }
              className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-brand-primary"
            />

            <button
              onClick={() => handleSend()}
              className="bg-brand-primary hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm"
            >
              Send
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};