import Link from "next/link";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Brief Inquiry",
    desc: "Tell us what you need — a short call, email, or WhatsApp message is enough to get started.",
  },
  {
    num: "02",
    title: "Search & Assessment",
    desc: "We source candidates from our network, conduct structured interviews, and assess skills relevant to your role.",
  },
  {
    num: "03",
    title: "Introduction",
    desc: "We introduce the most suitable candidates to you with a full profile. No surprises, no unvetted applications.",
  },
  {
    num: "04",
    title: "Placement & Follow-Up",
    desc: "Once a candidate is selected, we support onboarding and stay available to both sides throughout the placement.",
  },
];

export default function HowItWorksPreview() {
  return (
    <section className="section-padding bg-brand-navy">
      <div className="container-max">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
            Our Process
          </p>
          <div className="w-10 h-0.5 bg-brand-gold mx-auto mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white leading-snug">
            From first contact to successful placement
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map(({ num, title, desc }, i) => (
            <div key={num} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-5 left-[calc(50%+28px)] right-0 h-px bg-brand-gold/20" />
              )}
              <div className="w-10 h-10 bg-brand-gold/15 border border-brand-gold/30 rounded-xl flex items-center justify-center mb-5">
                <span className="text-brand-gold font-semibold text-xs font-mono">{num}</span>
              </div>
              <h4 className="text-white font-semibold text-sm mb-2">{title}</h4>
              <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/for-employers" className="btn-primary">
            Start a Hiring Inquiry <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
