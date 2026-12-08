import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Expertise | HC Workforce Solutions LLC",
  description:
    "Discover HC Workforce Solutions' four staffing specialisations: Corporate & Business Support, Hospitality & Lifestyle, Private Household & Estate Staffing, and Workforce & Operations.",
};

const divisions = [
  {
    id: "corporate",
    num: "01",
    title: "Corporate & Business Support",
    headline: "Professionals who keep your business running.",
    intro:
      "We place qualified professionals for office and business environments — from front-of-house reception to back-office support, executive assistance, HR, and customer service. Whether you need a single specialist or a support team, we find people who fit your culture and your standards.",
    roles: [
      "Receptionist & Front Desk",
      "Administrative Assistant",
      "Executive Assistant",
      "Office Coordinator",
      "HR Assistant",
      "Finance & Accounting Support",
      "Customer Service Representative",
      "Data Entry Specialist",
      "Office Manager",
      "Personal Assistant",
    ],
    who: "Offices, corporate headquarters, law firms, financial institutions, medical practices, embassies, and any business requiring administrative and support staff.",
  },
  {
    id: "hospitality",
    num: "02",
    title: "Hospitality & Lifestyle",
    headline: "Service staff who elevate the guest experience.",
    intro:
      "The hospitality industry runs on people. We place trained, experienced hospitality professionals who understand service standards, presentation, and the importance of a guest's first impression. From boutique hotels to large resorts, restaurants to event venues — we find staff who represent your establishment well.",
    roles: [
      "Hotel Front Office Agent",
      "Guest Relations Officer",
      "Room Attendant / Housekeeper",
      "F&B Server",
      "Restaurant Host",
      "Banquet & Events Staff",
      "Kitchen Support",
      "Barista & Bartender",
      "Concierge",
      "Spa & Wellness Attendant",
    ],
    who: "Hotels, resorts, restaurants, cafés, bars, event venues, catering companies, cruise lines, and lifestyle establishments.",
  },
  {
    id: "household",
    num: "03",
    title: "Private Household & Estate Staffing",
    headline: "Exceptional service for exceptional homes.",
    intro:
      "We work with private residences, estate owners, and households that require domestic professionals of the highest standard. We understand that household placements require a different level of care — trust, character, and discretion matter as much as skills. Every candidate we introduce for a household role has been personally assessed by our team, and all engagements are handled in full confidence.",
    roles: [
      "Head Housekeeper",
      "Housemaid",
      "Private Chef",
      "Personal Chef",
      "Estate Manager",
      "Head Gardener",
      "Maintenance Manager",
      "Personal Assistant",
      "Private Driver",
      "Butler",
      "Nanny",
      "Laundry & Wardrobe Manager",
      "Security Coordinator",
      "Live-in Household Staff",
    ],
    who: "Private residences, estate owners, property owners, and families requiring trusted domestic professionals. All engagements are handled with full confidentiality.",
    featured: true,
  },
  {
    id: "operations",
    num: "04",
    title: "Workforce & Operations",
    headline: "Dependable staff for operational environments.",
    intro:
      "We supply reliable, skilled workers for industrial, retail, logistics, and healthcare support environments. Whether you need permanent operational staff or flexible cover for seasonal demand, we have candidates with the right skills and work ethic ready to contribute from day one.",
    roles: [
      "Factory & Production Worker",
      "Warehouse Staff",
      "Logistics & Delivery Support",
      "Packing & Assembly Worker",
      "Retail Sales Associate",
      "Cashier",
      "Merchandiser",
      "Healthcare Support Worker",
      "Caregiver",
      "Security Guard",
      "Cleaning & Janitorial Staff",
      "Facility Support",
    ],
    who: "Factories, warehouses, logistics companies, retail stores, supermarkets, malls, healthcare facilities, cleaning companies, and any business requiring operational or support-level workforce.",
  },
];

export default function OurExpertisePage() {
  return (
    <main className="min-h-screen bg-brand-ivory pt-24 pb-20">
      {/* Page header */}
      <div className="bg-brand-navy text-white py-20 px-4">
        <div className="container-max">
          <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
            Our Expertise
          </p>
          <div className="w-10 h-0.5 bg-brand-gold mb-6" />
          <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-snug mb-5 max-w-2xl">
            Four Divisions.<br />One Standard of Excellence.
          </h1>
          <p className="text-white/60 text-base leading-relaxed max-w-xl">
            From corporate offices and hospitality venues to private households and operational
            environments — we place carefully selected professionals across four areas of specialisation.
          </p>
        </div>
      </div>

      {/* Quick nav */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="container-max px-4 sm:px-6 overflow-x-auto">
          <div className="flex gap-0 min-w-max">
            {divisions.map((d) => (
              <a
                key={d.id}
                href={`#${d.id}`}
                className="px-5 py-4 text-xs font-semibold text-brand-slate hover:text-brand-navy border-b-2 border-transparent hover:border-brand-gold transition-all whitespace-nowrap uppercase tracking-wider"
              >
                {d.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Divisions */}
      <div className="container-max px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        {divisions.map((d, i) => (
          <section key={d.id} id={d.id} className="scroll-section">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-14 items-start ${i % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>

              {/* Text */}
              <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-brand-gold font-semibold text-xs font-mono">{d.num}</span>
                  <div className="w-8 h-px bg-brand-gold" />
                </div>
                <h2 className={`font-serif text-3xl sm:text-4xl font-normal leading-snug mb-4 ${
                  d.featured ? "text-brand-navy" : "text-brand-navy"
                }`}>
                  {d.title}
                </h2>
                <p className="text-brand-gold text-sm font-medium mb-5">{d.headline}</p>
                <p className="text-brand-slate text-sm leading-relaxed mb-6">{d.intro}</p>
                <div className="bg-brand-gold/8 border border-brand-gold/20 rounded-xl p-4 mb-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-2">Who we serve</p>
                  <p className="text-brand-slate text-xs leading-relaxed">{d.who}</p>
                </div>
                <Link href="/for-employers" className="btn-primary text-sm">
                  Start a Hiring Inquiry <ArrowRight size={15} />
                </Link>
              </div>

              {/* Roles */}
              <div className={`${d.featured ? "bg-brand-navy" : "bg-white"} rounded-2xl p-8 border ${d.featured ? "border-brand-navy" : "border-gray-200"} ${i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                <p className={`text-xs font-semibold uppercase tracking-widest mb-5 ${d.featured ? "text-brand-gold" : "text-brand-gold"}`}>
                  Roles we place
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {d.roles.map((role) => (
                    <div key={role} className="flex items-center gap-2.5">
                      <div className="w-1 h-1 rounded-full bg-brand-gold flex-shrink-0" />
                      <span className={`text-sm ${d.featured ? "text-white/75" : "text-brand-slate"}`}>{role}</span>
                    </div>
                  ))}
                </div>
                {d.featured && (
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <p className="text-white/40 text-xs leading-relaxed">
                      All household and residential placements are handled with complete discretion.
                      Client and candidate identities are protected at all times.
                    </p>
                  </div>
                )}
              </div>

            </div>
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="bg-brand-navy py-16 px-4">
        <div className="container-max text-center">
          <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">Ready to hire?</p>
          <h2 className="font-serif text-3xl font-normal text-white mb-5">
            Tell us what you need and we will find the right person.
          </h2>
          <p className="text-white/55 text-sm mb-8 max-w-lg mx-auto">
            Send a brief inquiry and we will respond within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/for-employers" className="btn-primary">
              Start a Hiring Inquiry <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-outline-white">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
