import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "@/app/globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AIChatAssistant } from "@/components/ai/AIChatAssistant";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BlogPilot AI - Agentic Web Platform",
  description: "Production-ready Agentic AI platform for automated content workflows",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jost.variable}>
      <body className={`${jost.className} bg-brand-light text-slate-900 antialiased min-h-screen flex flex-col`}>
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <AIChatAssistant />
        </AuthProvider>
      </body>
    </html>
  );
}