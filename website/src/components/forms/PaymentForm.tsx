"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, CheckCircle, AlertCircle } from "lucide-react";
import Button from "@/components/ui/Button";

interface FormState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

const paymentPurposes = [
  "Program Fee",
  "Training Fee",
  "Membership Fee",
  "Event Registration",
  "Consultation Fee",
  "Other",
];

export default function PaymentForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    amount: "",
    currency: "TZS",
    purpose: "",
    reference: "",
  });
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState({ status: "loading", message: "" });

    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        const data = await res.json();
        setState({
          status: "success",
          message: data.message || "Payment request submitted. You will receive payment instructions via email.",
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
        className="text-center py-16 px-8 rounded-3xl bg-emerald-50 border border-emerald-100"
      >
        <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-500" />
        </div>
        <h3 className="text-2xl font-bold text-emerald-800 mb-4">Payment Request Received!</h3>
        <p className="text-emerald-600 max-w-md mx-auto">{state.message}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-ocean-50 flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-ocean-400" />
        </div>
        <h3 className="text-xl font-bold text-ocean-900">Payment Details</h3>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2">
          <label htmlFor="pay-name" className="block text-sm font-medium text-ocean-700 mb-2">
            Full Name *
          </label>
          <input
            id="pay-name"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label htmlFor="pay-email" className="block text-sm font-medium text-ocean-700 mb-2">
            Email Address *
          </label>
          <input
            id="pay-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="pay-phone" className="block text-sm font-medium text-ocean-700 mb-2">
            Phone Number *
          </label>
          <input
            id="pay-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            placeholder="+255 XXX XXX XXX"
          />
        </div>

        <div>
          <label htmlFor="pay-amount" className="block text-sm font-medium text-ocean-700 mb-2">
            Amount *
          </label>
          <div className="relative">
            <input
              id="pay-amount"
              type="number"
              required
              min="1000"
              step="100"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full pl-5 pr-20 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="50,000"
            />
            <select
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-ocean-50 text-ocean-700 text-sm font-medium rounded-xl px-3 py-1.5 border-none focus:outline-none"
            >
              <option value="TZS">TZS</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="pay-purpose" className="block text-sm font-medium text-ocean-700 mb-2">
            Payment Purpose *
          </label>
          <select
            id="pay-purpose"
            required
            value={form.purpose}
            onChange={(e) => setForm({ ...form, purpose: e.target.value })}
            className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
          >
            <option value="">Select purpose</option>
            {paymentPurposes.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="pay-ref" className="block text-sm font-medium text-ocean-700 mb-2">
            Reference / Notes
          </label>
          <input
            id="pay-ref"
            type="text"
            value={form.reference}
            onChange={(e) => setForm({ ...form, reference: e.target.value })}
            className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            placeholder="Invoice number, event name, or other reference"
          />
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100">
        <p className="text-sm text-amber-700">
          <strong>Note:</strong> Online payment processing via NBC bank is coming soon.
          After submitting, you&apos;ll receive bank transfer instructions via email.
          For immediate payments, use the bank details shown on the right.
        </p>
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
            Processing...
          </>
        ) : (
          <>
            Submit Payment Request
            <CreditCard className="w-5 h-5" />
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
