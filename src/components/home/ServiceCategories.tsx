import Link from "next/link";
import { ArrowRight } from "lucide-react";

const divisions = [
  {
    id: "corporate",
    title: "Corporate & Business Support",
    desc: "Office administrators, executive assistants, receptionists, HR, finance, and customer service professionals for businesses of all sizes.",
    href: "/our-expertise#corporate",
  },
  {
    id: "hospitality",
    title: "Hospitality & Lifestyle",
    desc: "Front office, food and beverage, housekeeping, events, and service staff for hotels, restaurants, resorts, and lifestyle establishments.",
    href: "/our-expertise#hospitality",
  },
  {
    id: "household",
    title: "Private Household & Estate Staffing",
    desc: "Housekeepers, private chefs, maintenance staff, gardeners, personal assistants, and estate professionals for private residences.",
    href: "/our-expertise#household",
    featured: true,
  },
  {
    id: "operations",
    title: "Workforce & Operations",
    desc: "Factory, warehouse, logistics, industrial, retail, and healthcare support staff for operational and commercial environments.",
    href: "/our-expertise#operations",
  },
];

export default function ServiceCategories() {
  return (
    <section className="section-padding bg-brand-ivory">
      <div className="container-max">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
              Our Expertise
            </p>
            <div className="w-10 h-0.5 bg-brand-gold mb-5" />
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-brand-navy leading-snug">
              Four Areas of Specialisation
            </h2>
          </div>
          <Link href="/our-expertise" className="btn-secondary text-sm self-start md:self-end">
            View All <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {divisions.map(({ id, title, desc, href, featured }) => (
            <Link
              key={id}
              href={href}
              className={`group rounded-2xl p-8 border transition-all duration-200 hover:shadow-card ${
                featured
                  ? "bg-brand-navy border-brand-navy text-white"
                  : "bg-white border-gray-200 hover:border-brand-gold/40"
              }`}
            >
              <div className="w-8 h-0.5 bg-brand-gold mb-6" />
              <h3 className={`font-semibold text-base mb-3 group-hover:text-brand-gold transition-colors ${
                featured ? "text-white" : "text-brand-navy"
              }`}>
                {title}
              </h3>
              <p className={`text-sm leading-relaxed mb-5 ${
                featured ? "text-white/60" : "text-brand-slate"
              }`}>
                {desc}
              </p>
              <div className={`flex items-center gap-2 text-xs font-semibold ${
                featured ? "text-brand-gold" : "text-brand-gold"
              }`}>
                Learn more <ArrowRight size={13} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
