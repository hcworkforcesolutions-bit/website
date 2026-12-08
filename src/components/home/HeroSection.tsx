import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-brand-navy overflow-hidden">
      {/* Subtle radial background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`, backgroundSize: "40px 40px" }}
      />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-brand-gold/8 rounded-full blur-3xl" />

      <div className="container-max px-4 sm:px-6 lg:px-8 pt-28 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left: Text */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-6 h-px bg-brand-gold" />
              <span className="text-brand-gold text-xs font-semibold uppercase tracking-widest">
                Recruitment & Staffing · Yerevan, Armenia
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl font-normal text-white leading-[1.1] mb-6">
              Exceptional People.<br />
              <em className="text-brand-gold/90">Lasting Partnerships.</em>
            </h1>

            <p className="text-white/65 text-lg leading-relaxed mb-10 max-w-lg">
              HC Workforce Solutions is a recruitment and staffing partner based in Yerevan,
              Armenia, connecting businesses, hospitality establishments and private households
              with carefully selected professionals — locally and internationally.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <Link href="/for-employers" className="btn-primary text-sm px-7 py-3.5">
                Hire Talent <ArrowRight size={16} />
              </Link>
              <Link href="/for-job-seekers" className="btn-outline-white text-sm px-7 py-3.5">
                Explore Careers
              </Link>
            </div>

            {/* Trust bar */}
            <div className="flex flex-col sm:flex-row gap-5 pt-8 border-t border-white/10">
              {[
                "Based in Yerevan, Armenia",
                "Serving businesses internationally",
                "Responding within 24 hours",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-brand-gold flex-shrink-0" />
                  <span className="text-white/50 text-xs">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className="hidden lg:block relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[580px]">
              <Image
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&q=85"
                alt="Professional team — HC Workforce Solutions"
                fill
                className="object-cover"
                priority
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-brand-navy/10 to-transparent" />

              {/* Gold accent line */}
              <div className="absolute top-6 left-6 w-12 h-0.5 bg-brand-gold" />

              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-5 shadow-lg">
                <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-3">
                  What we do
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                  {[
                    "Corporate & Business Support",
                    "Private Household & Estate",
                    "Hospitality & Lifestyle",
                    "Workforce & Operations",
                  ].map((d) => (
                    <div key={d} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-brand-gold flex-shrink-0" />
                      <span className="text-brand-navy text-xs font-medium">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative ring */}
            <div className="absolute -top-5 -right-5 w-28 h-28 border border-brand-gold/25 rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-brand-ivory to-transparent" />
    </section>
  );
}
