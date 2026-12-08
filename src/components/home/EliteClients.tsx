import Link from "next/link";
import { ArrowRight } from "lucide-react";

const roles = [
  "Private Chef", "Head Housekeeper", "Estate Manager",
  "Personal Assistant", "Head Gardener", "Maintenance Manager",
  "Private Driver", "Butler", "Nanny", "Laundry & Wardrobe Manager",
  "Housemaid", "Security Coordinator",
];

export default function EliteClients() {
  return (
    <section className="section-padding bg-brand-navy relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
              Private Household & Estate
            </p>
            <div className="w-10 h-0.5 bg-brand-gold mb-6" />
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white leading-snug mb-6">
              Exceptional Service for<br />Exceptional Homes.
            </h2>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              We work with private residences, estate owners, and households that require
              domestic professionals of the highest standard — placed with complete discretion
              and confidentiality on all sides.
            </p>
            <p className="text-white/60 text-sm leading-relaxed mb-10">
              We understand that in private household placements, trust and character matter
              as much as skills. Every candidate we introduce for a household role has been
              personally assessed by our team.
            </p>
            <Link href="/our-expertise#household" className="btn-primary">
              Learn About Household Staffing <ArrowRight size={16} />
            </Link>
          </div>

          {/* Right */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-6">
              Household roles we place
            </p>
            <div className="flex flex-wrap gap-2.5">
              {roles.map((role) => (
                <span key={role}
                  className="bg-white/8 border border-white/15 text-white/75 text-xs font-medium px-4 py-2 rounded-full">
                  {role}
                </span>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/40 text-xs leading-relaxed">
                All household and residential placements are handled with full discretion.
                Client and candidate identities are never disclosed without explicit consent.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
