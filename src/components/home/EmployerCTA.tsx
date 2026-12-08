"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function EmployerCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const data = new FormData(e.currentTarget);
    const response = await fetch("https://formspree.io/f/maqgvzaw", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    setSubmitting(false);
    if (response.ok) setSubmitted(true);
  }

  return (
    <section className="section-padding bg-brand-ivory">
      <div className="container-max">
        {/* Dual CTA panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          <div className="bg-brand-navy rounded-2xl p-10 flex flex-col justify-between min-h-[280px]">
            <div>
              <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">For Employers</p>
              <h2 className="font-serif text-3xl font-normal text-white leading-snug mb-4">
                Hire the right people, the first time.
              </h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Tell us what you need and we will introduce carefully selected candidates — screened, interviewed, and assessed by our team.
              </p>
            </div>
            <Link href="/for-employers" className="btn-primary mt-8 self-start">
              Start a Hiring Inquiry <ArrowRight size={16} />
            </Link>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-10 flex flex-col justify-between min-h-[280px]">
            <div>
              <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">For Candidates</p>
              <h2 className="font-serif text-3xl font-normal text-brand-navy leading-snug mb-4">
                Find work that fits your skills.
              </h2>
              <p className="text-brand-slate text-sm leading-relaxed">
                We place professionals across hospitality, corporate, household, and operations roles — in Armenia and internationally.
              </p>
            </div>
            <Link href="/for-job-seekers" className="btn-secondary mt-8 self-start">
              Explore Careers <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Quick inquiry form */}
        <div className="bg-brand-navy rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="p-10 lg:p-12">
              <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">Quick Inquiry</p>
              <h3 className="font-serif text-2xl font-normal text-white mb-4">
                Tell us your staffing need
              </h3>
              <p className="text-white/55 text-sm leading-relaxed mb-8">
                Send us a brief message and we will respond within 24 hours.
              </p>
              <ul className="space-y-2.5">
                {[
                  "Pre-screened, interview-assessed candidates",
                  "Temporary, contract, or permanent placements",
                  "Corporate, hospitality, household, and more",
                  "Confidential handling for sensitive engagements",
                ].map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <CheckCircle2 size={14} className="text-brand-gold flex-shrink-0" />
                    <span className="text-white/70 text-xs">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/5 p-10 lg:p-12 border-l border-white/10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-10 text-center">
                  <CheckCircle2 size={40} className="text-green-400 mb-4" />
                  <h3 className="text-white font-semibold text-lg mb-2">Inquiry Received</h3>
                  <p className="text-white/55 text-sm">We will be in touch within 24 hours.</p>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <input name="company" type="text" placeholder="Company or household name"
                    className="w-full bg-white/10 border border-white/15 rounded-lg px-4 py-3 text-white text-sm placeholder-white/35 focus:outline-none focus:ring-1 focus:ring-brand-gold" />
                  <input name="name" type="text" placeholder="Your name" required
                    className="w-full bg-white/10 border border-white/15 rounded-lg px-4 py-3 text-white text-sm placeholder-white/35 focus:outline-none focus:ring-1 focus:ring-brand-gold" />
                  <input name="email" type="email" placeholder="Email address" required
                    className="w-full bg-white/10 border border-white/15 rounded-lg px-4 py-3 text-white text-sm placeholder-white/35 focus:outline-none focus:ring-1 focus:ring-brand-gold" />
                  <select name="staff_type"
                    className="w-full bg-white/10 border border-white/15 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold appearance-none">
                    <option value="" className="bg-brand-navy">Type of staff needed</option>
                    <option value="corporate" className="bg-brand-navy">Corporate & Business Support</option>
                    <option value="hospitality" className="bg-brand-navy">Hospitality & Lifestyle</option>
                    <option value="household" className="bg-brand-navy">Private Household & Estate</option>
                    <option value="operations" className="bg-brand-navy">Workforce & Operations</option>
                    <option value="other" className="bg-brand-navy">Other</option>
                  </select>
                  <textarea name="description" rows={3} placeholder="Brief description of your need..."
                    className="w-full bg-white/10 border border-white/15 rounded-lg px-4 py-3 text-white text-sm placeholder-white/35 focus:outline-none focus:ring-1 focus:ring-brand-gold resize-none" />
                  <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
                    {submitting ? "Sending…" : <span className="flex items-center gap-2">Submit Inquiry <ArrowRight size={16} /></span>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
