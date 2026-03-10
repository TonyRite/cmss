"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, CheckCircle, AlertCircle } from "lucide-react";
import Button from "@/components/ui/Button";

interface FormState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

const presetAmounts = [
  { label: "25,000", value: "25000" },
  { label: "50,000", value: "50000" },
  { label: "100,000", value: "100000" },
  { label: "250,000", value: "250000" },
  { label: "500,000", value: "500000" },
  { label: "1,000,000", value: "1000000" },
];

export default function DonationForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    amount: "",
    currency: "TZS",
    frequency: "one-time",
    anonymous: false,
    message: "",
  });
  const [customAmount, setCustomAmount] = useState(false);
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });

  function selectAmount(value: string) {
    setForm({ ...form, amount: value });
    setCustomAmount(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState({ status: "loading", message: "" });

    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        const data = await res.json();
        setState({
          status: "success",
          message: data.message || "Thank you for your generous donation!",
        });
      } else {
        const data = await res.json();
        setState({ status: "error", message: data.error || "Something went wrong." });
      }
    } catch {
      setState({ status: "error", message: "Network error. Please try again." });
    }
  }

  if (state.status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 px-8 rounded-3xl bg-gradient-to-br from-ocean-50 to-emerald-50 border border-ocean-100"
      >
        <div className="w-20 h-20 rounded-full bg-ocean-100 flex items-center justify-center mx-auto mb-6">
          <Heart className="w-10 h-10 text-ocean-500 fill-ocean-500" />
        </div>
        <h3 className="text-2xl font-bold text-ocean-900 mb-4">Thank You!</h3>
        <p className="text-ocean-600 max-w-md mx-auto">{state.message}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Amount Selection */}
      <div>
        <label className="block text-sm font-medium text-ocean-700 mb-4">
          Select Donation Amount ({form.currency})
        </label>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {presetAmounts.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => selectAmount(preset.value)}
              className={`py-4 rounded-2xl text-center font-bold transition-all duration-200 ${
                form.amount === preset.value && !customAmount
                  ? "bg-ocean-400 text-white shadow-lg shadow-ocean-400/25 scale-105"
                  : "bg-ocean-50 text-ocean-700 hover:bg-ocean-100 border border-ocean-100"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => { setCustomAmount(true); setForm({ ...form, amount: "" }); }}
            className={`text-sm font-medium transition-colors ${
              customAmount ? "text-ocean-400" : "text-ocean-500 hover:text-ocean-400"
            }`}
          >
            Enter custom amount
          </button>
          <select
            value={form.currency}
            onChange={(e) => setForm({ ...form, currency: e.target.value })}
            className="bg-ocean-50 text-ocean-700 text-sm font-medium rounded-xl px-3 py-2 border-none focus:outline-none"
          >
            <option value="TZS">TZS</option>
            <option value="USD">USD</option>
          </select>
        </div>

        {customAmount && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4"
          >
            <input
              type="number"
              min="1000"
              step="100"
              required
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all text-lg font-bold"
              placeholder="Enter amount"
              autoFocus
            />
          </motion.div>
        )}
      </div>

      {/* Frequency */}
      <div>
        <label className="block text-sm font-medium text-ocean-700 mb-3">
          Donation Frequency
        </label>
        <div className="flex gap-3">
          {[
            { label: "One-time", value: "one-time" },
            { label: "Monthly", value: "monthly" },
            { label: "Quarterly", value: "quarterly" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setForm({ ...form, frequency: opt.value })}
              className={`flex-1 py-3 rounded-2xl text-sm font-medium transition-all duration-200 ${
                form.frequency === opt.value
                  ? "bg-ocean-400 text-white shadow-md shadow-ocean-400/20"
                  : "bg-ocean-50 text-ocean-600 hover:bg-ocean-100 border border-ocean-100"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Donor Info */}
      <div className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="don-name" className="block text-sm font-medium text-ocean-700 mb-2">
              Full Name {!form.anonymous && "*"}
            </label>
            <input
              id="don-name"
              type="text"
              required={!form.anonymous}
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              disabled={form.anonymous}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all disabled:opacity-50 disabled:bg-ocean-50"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="don-email" className="block text-sm font-medium text-ocean-700 mb-2">
              Email Address *
            </label>
            <input
              id="don-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="For receipt"
            />
          </div>
        </div>

        <div>
          <label htmlFor="don-phone" className="block text-sm font-medium text-ocean-700 mb-2">
            Phone Number
          </label>
          <input
            id="don-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            placeholder="+255 XXX XXX XXX (for mobile payment)"
          />
        </div>

        <div>
          <label htmlFor="don-message" className="block text-sm font-medium text-ocean-700 mb-2">
            Leave a Message (optional)
          </label>
          <textarea
            id="don-message"
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all resize-none"
            placeholder="Share why you're donating..."
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            id="anonymous"
            type="checkbox"
            checked={form.anonymous}
            onChange={(e) => setForm({ ...form, anonymous: e.target.checked })}
            className="w-5 h-5 rounded border-ocean-300 text-ocean-400 focus:ring-ocean-400"
          />
          <label htmlFor="anonymous" className="text-sm text-ocean-600">
            Make my donation anonymous
          </label>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-ocean-50 border border-ocean-100">
        <p className="text-sm text-ocean-600">
          <strong>Secure Donation:</strong> Your donation will be processed through CMSS&apos;s NBC bank account.
          You will receive payment instructions and a donation receipt via email.
          Online payment processing is coming soon.
        </p>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={state.status === "loading" || !form.amount}
        className="w-full"
      >
        {state.status === "loading" ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Processing...
          </>
        ) : (
          <>
            Donate {form.amount ? `${Number(form.amount).toLocaleString()} ${form.currency}` : ""}
            <Heart className="w-5 h-5" />
          </>
        )}
      </Button>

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
