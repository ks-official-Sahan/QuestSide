"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { COMPANY } from "@/lib/constants/company";
import { Button } from "@/components/ui/Button";
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";

export function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Property Management & Landlord SLA",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          source: "contact",
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit inquiry.");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Submission failed. Please try again.";
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-28 md:py-36 px-4 md:px-8 max-w-screen-2xl mx-auto border-t border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: HQ Details & SLA Info (5 Cols) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
              <span>DIRECT CONSULTATION & HOTLINE</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight text-white leading-tight">
              Request Landlord Advisory or <span className="italic font-display font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#F5F0E8] to-[#C5A059]">Portfolio Audit.</span>
            </h2>

            <p className="text-white/70 text-base font-body leading-relaxed">
              Connect directly with QuestSide senior advisors for landlord representation, property management enrolment, or off-plan acquisitions.
            </p>
          </div>

          {/* Contact Details Cards */}
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-headline font-bold uppercase text-white">24/7 SLA Emergency Dispatcher</div>
                <a href={`tel:${COMPANY.contact.emergency_hotline}`} className="text-sm font-mono text-[#C5A059] font-bold hover:underline">
                  {COMPANY.contact.emergency_hotline}
                </a>
                <div className="text-[11px] text-white/50">Office Line: {COMPANY.contact.phone_office}</div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-headline font-bold uppercase text-white">Official Email Address</div>
                <a href={`mailto:${COMPANY.contact.email}`} className="text-sm font-mono text-[#C5A059] font-bold hover:underline">
                  {COMPANY.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#1B2A4A] text-[#C5A059] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-headline font-bold uppercase text-white">Abu Dhabi Headquarters</div>
                <div className="text-xs font-body text-white/70 leading-relaxed">
                  {COMPANY.location.address}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="double-bezel-outer">
            <div className="double-bezel-inner space-y-6">
              
              {submitted ? (
                <div className="py-16 text-center space-y-4 animate-in fade-in duration-200 ease-out">
                  <CheckCircle2 className="w-16 h-16 text-[#C5A059] mx-auto transition-transform duration-300 ease-out scale-100" />
                  <h3 className="text-2xl font-headline font-bold text-white">Inquiry Received</h3>
                  <p className="text-white/70 text-sm max-w-md mx-auto">
                    Thank you. A senior QuestSide advisor will contact you within 15 minutes.
                  </p>
                  <Button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        service: "Property Management & Landlord SLA",
                        message: "",
                      });
                    }}
                    size="md"
                    variant="outline"
                    className="mt-4"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-xl font-headline font-bold text-white">Privileged Inquiry Form</h3>
                    <p className="text-xs text-white/50">All communications are strictly confidential under UAE data privacy regulations.</p>
                  </div>

                  <AnimatePresence>
                    {errorMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] as const }}
                        className="p-4 rounded-xl bg-red-900/30 border border-red-500/50 flex items-center gap-3 text-red-300 text-xs font-body"
                      >
                        <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
                        <span>{errorMessage}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="inquiry-name" className="text-xs font-bold font-headline uppercase tracking-wider text-white/70">
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Tariq Al-Mansoori"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-[border-color,box-shadow,background-color] duration-160 ease-out"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="inquiry-phone" className="text-xs font-bold font-headline uppercase tracking-wider text-white/70">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+971 50 000 0000"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-[border-color,box-shadow,background-color] duration-160 ease-out"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="inquiry-email" className="text-xs font-bold font-headline uppercase tracking-wider text-white/70">
                        Email Address *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-[border-color,box-shadow,background-color] duration-160 ease-out"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="inquiry-service" className="text-xs font-bold font-headline uppercase tracking-wider text-white/70">
                        Service Interest *
                      </label>
                      <select
                        id="inquiry-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#16181b] border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-[border-color,box-shadow,background-color] duration-160 ease-out cursor-pointer"
                      >
                        <option value="Property Management & Landlord SLA">Property Management & Landlord SLA</option>
                        <option value="Buying Luxury Property (Saadiyat / Yas)">Buying Luxury Property (Saadiyat / Yas)</option>
                        <option value="Selling Property">Selling Property</option>
                        <option value="Commercial & Retail Leasing">Commercial & Retail Leasing</option>
                        <option value="Investment & Golden Visa">Investment & Golden Visa</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="inquiry-message" className="text-xs font-bold font-headline uppercase tracking-wider text-white/70">
                      Message / Property Requirements
                    </label>
                    <textarea
                      id="inquiry-message"
                      maxLength={5000}
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your property goals, villa location, or management requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-[border-color,box-shadow,background-color] duration-160 ease-out resize-none"
                    ></textarea>
                  </div>

                  <Button type="submit" loading={loading} size="lg" className="w-full flex items-center justify-center gap-3">
                    <span>Submit Inquiry</span>
                    <Send className="w-4 h-4 text-black" />
                  </Button>
                </form>
              )}

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
