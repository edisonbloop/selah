"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate submission — wire to backend as needed
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans font-medium selection:bg-blue-100 selection:text-blue-900 pb-24">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white font-bold text-sm">
            Se
          </div>
          <span className="font-semibold tracking-tight uppercase text-sm">SELAH</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-500">
          <Link href="/blog" className="hover:text-gray-900 transition-colors">Blog</Link>
          <Link href="https://bit.ly/4cjm2WL" className="hover:text-gray-900 transition-colors">Instagram</Link>
          <Link href="https://bit.ly/3VNG9He" className="hover:text-gray-900 transition-colors">Books</Link>
          <Link href="https://bit.ly/3VNHPAw" className="hover:text-gray-900 transition-colors">Substack</Link>
        </div>

        <Link
          href="/contact"
          className="hidden md:flex items-center gap-2 px-4 py-2 bg-white text-gray-900 rounded-full text-sm shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          Talk to me <ArrowRight className="w-4 h-4 text-gray-400" />
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-16 md:mt-20">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back home
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div className="relative">
            <div className="absolute -top-6 -left-4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-sm border border-blue-100/50 text-blue-600 text-[11px] font-bold uppercase tracking-wider mb-6 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                </span>
                Get in touch
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-6">
                Talk to me.
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed max-w-sm mb-10">
                Whether it&apos;s a question about my books, a collaboration idea, or just a thought you want to share — I&apos;d love to hear from you.
              </p>

              <div className="flex items-center gap-3 text-sm text-gray-500">
                <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 text-blue-500">
                  <Mail className="w-4 h-4" />
                </div>
                <span>hello@selahspott.com</span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.05)] p-8 md:p-10">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center h-64 text-center gap-4">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-50 text-emerald-500">
                  <Send className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Message sent!</h2>
                <p className="text-gray-500 text-sm max-w-xs">
                  Thank you for reaching out. I&apos;ll get back to you as soon as I can.
                </p>
                <button
                  onClick={() => { setForm({ name: "", email: "", message: "" }); setStatus("idle"); }}
                  className="mt-2 text-sm text-blue-500 font-semibold hover:text-blue-600 transition-colors"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Selah Reader"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="hello@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="What's on your mind..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 text-white rounded-xl text-sm font-semibold shadow-lg shadow-gray-900/20 hover:shadow-xl hover:shadow-gray-900/30 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? "Sending…" : <>Send message <Send className="w-4 h-4" /></>}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-gray-200/60 pt-10 pb-8 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 font-medium">
          <Link href="/" className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-500 text-white font-bold text-xs">Se</div>
            <span className="font-semibold text-gray-900 uppercase text-sm tracking-tight">SELAH</span>
          </Link>
          <p>© {new Date().getFullYear()} SELAH. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
