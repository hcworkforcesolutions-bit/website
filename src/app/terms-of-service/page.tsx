import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | HC Workforce Solutions LLC",
  description:
    "Terms of Service for HC Workforce Solutions LLC. Understand the terms governing use of our recruitment and staffing services.",
};

const sections = [
  {
    id: "intro",
    title: "Introduction",
    content: `These Terms of Service ("Terms") govern your use of the HC Workforce Solutions LLC website (hcworkforcesolutions.com) and the recruitment and staffing services we provide. By accessing our website or engaging our services, you agree to be bound by these Terms.

HC Workforce Solutions LLC is a recruitment and staffing agency registered and operating in Yerevan, Armenia. We connect employers and organisations with qualified candidates across a range of industries and service areas, including corporate and business support, hospitality, private household staffing, and workforce operations.`,
  },
  {
    id: "services",
    title: "Our Services",
    content: `HC Workforce Solutions LLC provides recruitment and staffing services, including:

— Permanent and temporary placement of candidates with employer clients
— Candidate sourcing, screening, and introduction to employers
— Private household and estate staffing (housekeepers, private chefs, maintenance staff, and related roles)
— Hospitality and corporate staffing
— Workforce and operational staffing

We act as an intermediary between employers and candidates. We do not employ candidates directly unless otherwise stated in a separate written agreement.`,
  },
  {
    id: "employer-terms",
    title: "Terms for Employers",
    content: `By engaging HC Workforce Solutions LLC as your staffing partner, you agree to the following:

Accuracy of information: You will provide accurate, complete, and lawful information about the role you are recruiting for, your organisation, and working conditions.

Confidentiality: Candidate information shared with you is provided for the sole purpose of evaluating suitability for the specified role. You may not share candidate details with third parties without our prior written consent.

Fees and payment: Placement fees are agreed separately in writing before any candidate is introduced. Fees become payable upon acceptance of a candidate introduction, as defined in the agreed fee structure.

Non-circumvention: If you engage a candidate introduced by HC Workforce Solutions LLC — whether for the original role or any other position — within 12 months of their introduction, the agreed placement fee applies.

Conduct: All interactions with candidates must be lawful, respectful, and compliant with applicable employment laws in your jurisdiction.`,
  },
  {
    id: "candidate-terms",
    title: "Terms for Candidates",
    content: `By submitting your information to HC Workforce Solutions LLC, you agree to the following:

Accuracy of information: All information you provide — including work history, qualifications, identity documents, and references — must be accurate and truthful. Providing false information may result in disqualification and may be reported to relevant authorities where required.

Consent to introduction: You consent to HC Workforce Solutions LLC sharing your professional profile and relevant information with potential employers for the purpose of recruitment. You will be informed before any specific introduction is made.

Confidentiality: Details of employers and placement opportunities shared with you are confidential. You may not disclose employer details to third parties without our consent.

No fee to candidates: HC Workforce Solutions LLC does not charge fees to candidates for our recruitment services. Any party claiming to represent HC Workforce Solutions LLC and requesting payment from a candidate should be reported to us immediately.`,
  },
  {
    id: "website-use",
    title: "Website Use",
    content: `You may use our website for lawful purposes only. You agree not to:

— Use the website in any way that violates applicable laws or regulations
— Attempt to gain unauthorised access to any part of the website or its infrastructure
— Transmit unsolicited commercial communications (spam)
— Use automated tools to scrape, copy, or extract content from the website without our prior written permission

We reserve the right to restrict or terminate access to the website at our discretion without notice.`,
  },
  {
    id: "ip",
    title: "Intellectual Property",
    content: `All content on this website — including text, graphics, logos, and design — is the property of HC Workforce Solutions LLC or its licensors and is protected by applicable intellectual property laws.

You may not reproduce, distribute, or create derivative works from any content on this website without our prior written permission.`,
  },
  {
    id: "disclaimer",
    title: "Disclaimer of Warranties",
    content: `Our website and services are provided "as is" without warranties of any kind, either express or implied. We do not guarantee that:

— The website will be available at all times or free from errors
— Any specific employment outcome will result from using our services
— Candidate information provided to us is complete or accurate (accuracy is the responsibility of the candidate)

We make reasonable efforts to screen and verify candidates, but we cannot guarantee the suitability of any candidate for a specific role. Final hiring decisions remain the responsibility of the employer.`,
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    content: `To the fullest extent permitted by applicable law, HC Workforce Solutions LLC shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or services, including but not limited to loss of revenue, loss of data, or employment disputes.

Our total liability to you in connection with any services shall not exceed the fees paid to us in relation to the specific placement or service to which the claim relates.`,
  },
  {
    id: "confidentiality",
    title: "Confidential Engagements",
    content: `HC Workforce Solutions LLC handles VIP, private household, and high-profile engagements with full discretion. Where a placement is designated as confidential by the employer:

— The employer's identity will not be disclosed to candidates beyond what is necessary for the interview and placement process
— Neither party (employer nor candidate) will publicly discuss the engagement without mutual written consent
— HC Workforce Solutions LLC will not reference the engagement in any marketing material without explicit permission

We expect all parties involved in confidential engagements to uphold these standards.`,
  },
  {
    id: "governing-law",
    title: "Governing Law",
    content: `These Terms are governed by and construed in accordance with the laws of the Republic of Armenia. Any disputes arising from these Terms or our services shall be subject to the exclusive jurisdiction of the courts of the Republic of Armenia, unless otherwise agreed in writing.

Employers and candidates engaging with HC Workforce Solutions LLC from outside Armenia should be aware that additional laws in their jurisdiction may also apply.`,
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    content: `We may update these Terms from time to time. The "Last updated" date at the top of this page will reflect any changes. Continued use of our website or services after changes are posted constitutes your acceptance of the updated Terms.`,
  },
  {
    id: "contact",
    title: "Contact",
    content: `If you have questions about these Terms, please contact us:

HC Workforce Solutions LLC
Yerevan, Armenia
Email: info@hcworkforcesolutions.com
WhatsApp: +374 91 151795`,
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-brand-ivory pt-24 pb-20">
      {/* Header */}
      <div className="bg-brand-navy text-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
            Legal
          </p>
          <h1 className="font-serif text-4xl font-normal leading-snug mb-4">
            Terms of Service
          </h1>
          <p className="text-white/60 text-sm">
            Last updated: December 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        {/* Intro alert */}
        <div className="bg-brand-gold/10 border border-brand-gold/30 rounded-xl p-5 mb-10">
          <p className="text-brand-navy text-sm leading-relaxed">
            These Terms apply to employers, candidates, and all visitors who use{" "}
            <strong>hcworkforcesolutions.com</strong> or engage HC Workforce
            Solutions LLC&apos;s recruitment and staffing services. Please read them
            carefully before proceeding.
          </p>
        </div>

        {/* Table of contents */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-4">
            Contents
          </p>
          <ol className="space-y-2">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-sm text-brand-navy hover:text-brand-gold transition-colors"
                >
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-section">
              <div className="flex items-start gap-4 mb-3">
                <span className="text-brand-gold font-semibold text-xs mt-1 w-5 flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-xl font-semibold text-brand-navy">
                  {s.title}
                </h2>
              </div>
              <div className="ml-9">
                {s.content.split("\n\n").map((para, j) => (
                  <p
                    key={j}
                    className="text-brand-slate text-sm leading-relaxed mb-4 last:mb-0 whitespace-pre-line"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Back to top / related */}
        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-brand-slate">
            Questions?{" "}
            <Link
              href="/contact"
              className="text-brand-gold hover:underline font-medium"
            >
              Contact us
            </Link>{" "}
            or email{" "}
            <a
              href="mailto:info@hcworkforcesolutions.com"
              className="text-brand-gold hover:underline font-medium"
            >
              info@hcworkforcesolutions.com
            </a>
          </p>
          <Link
            href="/privacy-policy"
            className="text-sm text-brand-navy font-medium hover:text-brand-gold transition-colors"
          >
            View Privacy Policy →
          </Link>
        </div>
      </div>
    </main>
  );
}
