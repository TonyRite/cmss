"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import Button from "@/components/ui/Button";

interface FormState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState({ status: "loading", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setState({
          status: "success",
          message: "Thank you! Your message has been sent. We'll get back to you soon.",
        });
        setForm({ name: "", email: "", message: "" });
      } else {
        const data = await res.json();
        setState({
          status: "error",
          message: data.error || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot field for spam prevention */}
      <input
        type="text"
        name="website"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ocean-700 mb-2">
            Your Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ocean-700 mb-2">
            Your Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ocean-700 mb-2">
          Your Message
        </label>
        <textarea
          id="message"
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all resize-none"
          placeholder="Tell us about your inquiry..."
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={state.status === "loading"}
        className="w-full sm:w-auto"
      >
        {state.status === "loading" ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="w-5 h-5" />
          </>
        )}
      </Button>

      {/* Status messages */}
      {state.status === "success" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-100"
        >
          <CheckCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">{state.message}</p>
        </motion.div>
      )}

      {state.status === "error" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 text-red-700 border border-red-100"
        >
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">{state.message}</p>
        </motion.div>
      )}
    </form>
  );
}
