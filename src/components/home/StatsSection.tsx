export default function StatsSection() {
  return (
    <section className="bg-white border-b border-gray-100 py-5">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-center">
          {[
            "Based in Yerevan, Armenia",
            "Serving businesses and households internationally",
            "Responding within 24 hours",
            "9 staffing specialisations",
          ].map((item, i) => (
            <div key={item} className="flex items-center gap-3">
              {i > 0 && <div className="hidden sm:block w-1 h-1 rounded-full bg-brand-gold/40" />}
              <span className="text-brand-slate text-xs font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
