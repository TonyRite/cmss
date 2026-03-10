"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle, User, Mail, Phone, Calendar, BookOpen, Heart } from "lucide-react";
import Button from "@/components/ui/Button";

interface FormState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

const programOptions = [
  "Ocean Conservation & Beach Cleanup",
  "Maritime Safety Awareness",
  "Community Education & Outreach",
  "Research & Data Collection",
  "Event Coordination",
  "Media & Communications",
  "Other",
];

const skillOptions = [
  "Swimming / Diving",
  "First Aid / Emergency Response",
  "Photography / Videography",
  "Data Entry / Research",
  "Teaching / Facilitation",
  "Social Media / Marketing",
  "Project Management",
  "Languages (Translation)",
  "Technical / IT Skills",
];

export default function VolunteerForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    nationality: "",
    city: "",
    education: "",
    occupation: "",
    program: "",
    skills: [] as string[],
    experience: "",
    motivation: "",
    availability: "",
    emergencyName: "",
    emergencyPhone: "",
    agreeTerms: false,
  });
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });

  function handleSkillToggle(skill: string) {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState({ status: "loading", message: "" });

    try {
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setState({
          status: "success",
          message:
            "Your volunteer application has been submitted successfully! We will review your application and get back to you within 5 business days.",
        });
        setForm({
          fullName: "", email: "", phone: "", dateOfBirth: "", gender: "",
          nationality: "", city: "", education: "", occupation: "", program: "",
          skills: [], experience: "", motivation: "", availability: "",
          emergencyName: "", emergencyPhone: "", agreeTerms: false,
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
        <h3 className="text-2xl font-bold text-emerald-800 mb-4">Application Submitted!</h3>
        <p className="text-emerald-600 max-w-md mx-auto">{state.message}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* Personal Information */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-ocean-50 flex items-center justify-center">
            <User className="w-5 h-5 text-ocean-400" />
          </div>
          <h3 className="text-xl font-bold text-ocean-900">Personal Information</h3>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <label htmlFor="fullName" className="block text-sm font-medium text-ocean-700 mb-2">
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label htmlFor="vol-email" className="block text-sm font-medium text-ocean-700 mb-2">
              Email Address *
            </label>
            <input
              id="vol-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="vol-phone" className="block text-sm font-medium text-ocean-700 mb-2">
              Phone Number *
            </label>
            <input
              id="vol-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="+255 XXX XXX XXX"
            />
          </div>

          <div>
            <label htmlFor="dob" className="block text-sm font-medium text-ocean-700 mb-2">
              Date of Birth *
            </label>
            <input
              id="dob"
              type="date"
              required
              value={form.dateOfBirth}
              onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-ocean-700 mb-2">
              Gender *
            </label>
            <select
              id="gender"
              required
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="prefer-not">Prefer not to say</option>
            </select>
          </div>

          <div>
            <label htmlFor="nationality" className="block text-sm font-medium text-ocean-700 mb-2">
              Nationality *
            </label>
            <input
              id="nationality"
              type="text"
              required
              value={form.nationality}
              onChange={(e) => setForm({ ...form, nationality: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="Tanzanian"
            />
          </div>

          <div>
            <label htmlFor="city" className="block text-sm font-medium text-ocean-700 mb-2">
              City of Residence *
            </label>
            <input
              id="city"
              type="text"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="Dar es Salaam"
            />
          </div>
        </div>
      </div>

      {/* Education & Background */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-ocean-50 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-ocean-400" />
          </div>
          <h3 className="text-xl font-bold text-ocean-900">Education & Background</h3>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="education" className="block text-sm font-medium text-ocean-700 mb-2">
              Highest Education Level *
            </label>
            <select
              id="education"
              required
              value={form.education}
              onChange={(e) => setForm({ ...form, education: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            >
              <option value="">Select level</option>
              <option value="secondary">Secondary School</option>
              <option value="certificate">Certificate</option>
              <option value="diploma">Diploma</option>
              <option value="bachelors">Bachelor&apos;s Degree</option>
              <option value="masters">Master&apos;s Degree</option>
              <option value="phd">PhD</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="occupation" className="block text-sm font-medium text-ocean-700 mb-2">
              Current Occupation
            </label>
            <input
              id="occupation"
              type="text"
              value={form.occupation}
              onChange={(e) => setForm({ ...form, occupation: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="Student, Professional, etc."
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="experience" className="block text-sm font-medium text-ocean-700 mb-2">
              Previous Volunteer Experience
            </label>
            <textarea
              id="experience"
              rows={3}
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all resize-none"
              placeholder="Tell us about any previous volunteer work..."
            />
          </div>
        </div>
      </div>

      {/* Program & Skills */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-ocean-50 flex items-center justify-center">
            <Heart className="w-5 h-5 text-ocean-400" />
          </div>
          <h3 className="text-xl font-bold text-ocean-900">Program & Skills</h3>
        </div>

        <div className="space-y-5">
          <div>
            <label htmlFor="program" className="block text-sm font-medium text-ocean-700 mb-2">
              Preferred Volunteer Program *
            </label>
            <select
              id="program"
              required
              value={form.program}
              onChange={(e) => setForm({ ...form, program: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            >
              <option value="">Select a program</option>
              {programOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-ocean-700 mb-3">
              Relevant Skills (select all that apply)
            </label>
            <div className="flex flex-wrap gap-2">
              {skillOptions.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleSkillToggle(skill)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    form.skills.includes(skill)
                      ? "bg-ocean-400 text-white shadow-md shadow-ocean-400/20"
                      : "bg-ocean-50 text-ocean-600 hover:bg-ocean-100"
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="motivation" className="block text-sm font-medium text-ocean-700 mb-2">
              Why do you want to volunteer with CMSS? *
            </label>
            <textarea
              id="motivation"
              required
              rows={4}
              value={form.motivation}
              onChange={(e) => setForm({ ...form, motivation: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all resize-none"
              placeholder="Share your motivation and what you hope to contribute..."
            />
          </div>

          <div>
            <label htmlFor="availability" className="block text-sm font-medium text-ocean-700 mb-2">
              Availability *
            </label>
            <select
              id="availability"
              required
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
            >
              <option value="">Select availability</option>
              <option value="full-time">Full-time (5+ days/week)</option>
              <option value="part-time">Part-time (2-4 days/week)</option>
              <option value="weekends">Weekends only</option>
              <option value="flexible">Flexible / On-call</option>
            </select>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-ocean-50 flex items-center justify-center">
            <Phone className="w-5 h-5 text-ocean-400" />
          </div>
          <h3 className="text-xl font-bold text-ocean-900">Emergency Contact</h3>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="emergencyName" className="block text-sm font-medium text-ocean-700 mb-2">
              Contact Name *
            </label>
            <input
              id="emergencyName"
              type="text"
              required
              value={form.emergencyName}
              onChange={(e) => setForm({ ...form, emergencyName: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="Emergency contact name"
            />
          </div>
          <div>
            <label htmlFor="emergencyPhone" className="block text-sm font-medium text-ocean-700 mb-2">
              Contact Phone *
            </label>
            <input
              id="emergencyPhone"
              type="tel"
              required
              value={form.emergencyPhone}
              onChange={(e) => setForm({ ...form, emergencyPhone: e.target.value })}
              className="w-full px-5 py-3.5 rounded-2xl border border-ocean-200 bg-white text-ocean-900 placeholder:text-ocean-300 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
              placeholder="+255 XXX XXX XXX"
            />
          </div>
        </div>
      </div>

      {/* Terms */}
      <div className="flex items-start gap-3">
        <input
          id="agreeTerms"
          type="checkbox"
          required
          checked={form.agreeTerms}
          onChange={(e) => setForm({ ...form, agreeTerms: e.target.checked })}
          className="mt-1 w-5 h-5 rounded border-ocean-300 text-ocean-400 focus:ring-ocean-400"
        />
        <label htmlFor="agreeTerms" className="text-sm text-ocean-600 leading-relaxed">
          I confirm that the information provided is accurate. I agree to abide by
          CMSS volunteer program guidelines and code of conduct. *
        </label>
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
            Submitting...
          </>
        ) : (
          <>
            Submit Application
            <Send className="w-5 h-5" />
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
