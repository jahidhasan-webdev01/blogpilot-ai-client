// src/components/layout/Footer.tsx
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="w-full bg-white text-slate-600 border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand Info */}
          <div className="space-y-3">
            <h3 className="text-brand-primary text-lg font-bold flex items-center gap-2">
              <span>⚡ BlogPilot AI</span>
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              An intelligent agentic platform driving next-generation full-stack content & web workflows.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-slate-900 text-sm font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-brand-primary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-brand-primary transition">
                  Explore
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-primary transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-primary transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Platform / Legal */}
          <div>
            <h4 className="text-slate-900 text-sm font-semibold mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-brand-primary transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-primary transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-brand-primary transition">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div>
            <h4 className="text-slate-900 text-sm font-semibold mb-3">Connect</h4>
            <p className="text-sm text-slate-500 mb-3">Support: support@blogpilot.ai</p>
            <div className="flex gap-4 text-slate-500 text-sm font-medium">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-brand-primary transition">
                GitHub
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-brand-primary transition">
                Twitter
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-brand-primary transition">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 mt-8 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} BlogPilot AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};