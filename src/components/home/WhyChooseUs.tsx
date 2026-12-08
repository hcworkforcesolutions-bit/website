export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left */}
          <div>
            <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
              The HC Approach
            </p>
            <div className="w-10 h-0.5 bg-brand-gold mb-6" />
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-brand-navy leading-snug mb-8">
              We place people with care,<br />not just speed.
            </h2>
            <div className="bg-brand-ivory rounded-2xl p-8 border border-gray-100">
              <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
                Our commitment
              </p>
              <p className="text-brand-slate leading-relaxed text-sm">
                Every candidate we present has completed a structured interview and skills
                assessment with our team before any introduction is made. We understand your
                environment, your standards, and your expectations — then we find someone
                who fits them, not just someone who is available.
              </p>
            </div>
          </div>

          {/* Right – 3 principles */}
          <div className="space-y-8 pt-2">
            {[
              {
                num: "01",
                title: "Careful Selection",
                desc: "Every candidate completes a structured interview and assessment before we introduce them to any client. We do not forward unreviewed applications.",
              },
              {
                num: "02",
                title: "Personalised Placement",
                desc: "We take time to understand your environment, culture, and expectations — whether you are a business, a hotel, or a private household — before recommending anyone.",
              },
              {
                num: "03",
                title: "Lasting Support",
                desc: "Our involvement does not end at placement. We stay available to both sides to ensure the relationship works well from the start.",
              },
            ].map(({ num, title, desc }) => (
              <div key={num} className="flex gap-6 items-start">
                <span className="text-brand-gold font-semibold text-xs font-mono mt-1 flex-shrink-0">{num}</span>
                <div className="border-l border-brand-gold/25 pl-6">
                  <h3 className="text-brand-navy font-semibold text-base mb-2">{title}</h3>
                  <p className="text-brand-slate text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
