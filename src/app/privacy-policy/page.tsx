import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | HC Workforce Solutions LLC",
  description:
    "Privacy Policy for HC Workforce Solutions LLC. Learn how we collect, use, and protect your personal information.",
};

const sections = [
  {
    id: "intro",
    title: "Introduction",
    content: `HC Workforce Solutions LLC ("we," "our," or "us") is committed to protecting the privacy and personal data of everyone who interacts with our services — including employers, candidates, and website visitors. This Privacy Policy explains what information we collect, how we use it, and your rights in relation to it.

We operate from Yerevan, Armenia, and serve clients and candidates internationally. By using our website or submitting information through our forms, you agree to the practices described in this policy.`,
  },
  {
    id: "data-collected",
    title: "Information We Collect",
    content: `We collect personal information only when you voluntarily provide it to us. This may include:

Employer inquiries: Company name, your name, contact email, phone number, the role you are recruiting for, and any additional details you provide in a contact or inquiry form.

Candidate applications: Your name, contact email, phone number, work experience, skills, and any documents or information you submit through our application portal or contact forms.

Website usage: We may collect non-personal technical data such as browser type, pages visited, and approximate location via standard web analytics. This data is used only in aggregate form and is not linked to your identity.

WhatsApp and email communications: When you contact us via email or WhatsApp, we retain those communications for the purpose of managing your inquiry or application.`,
  },
  {
    id: "use",
    title: "How We Use Your Information",
    content: `We use the information we collect solely for the purposes for which it was provided:

— To respond to employer and candidate inquiries
— To match candidates with appropriate employment opportunities
— To maintain records of ongoing recruitment processes
— To contact you regarding updates to your application or inquiry
— To improve our services and website based on aggregated usage data

We do not use your personal data for automated decision-making or profiling.`,
  },
  {
    id: "sharing",
    title: "Sharing of Personal Information",
    content: `We do not sell, rent, or share your personal data with third parties for commercial purposes.

Your information may be shared in the following limited circumstances:

With prospective employers, only after you have been informed and have given consent to be introduced for a specific position.

With employers, only the information relevant to a recruitment process — never your full application file or any sensitive details you have asked us to keep confidential.

With service providers who operate on our behalf (such as form submission processors), who are contractually bound to keep your data secure and not use it for any other purpose.

Where required by applicable law or a lawful request from a government authority.

All VIP, private household, and confidential placements are handled with full discretion. We do not disclose the identity of clients or candidates involved in confidential engagements without explicit consent.`,
  },
  {
    id: "retention",
    title: "Data Retention",
    content: `We retain personal data only for as long as necessary to fulfil the purpose for which it was collected, or as required by applicable law.

Candidate records are retained for a period of up to 2 years from the date of last contact, after which they are securely deleted unless you have asked to remain in our candidate pool.

Employer inquiry records are retained for up to 1 year from the date of last contact.

You may request deletion of your data at any time by contacting us at info@hcworkforcesolutions.com.`,
  },
  {
    id: "security",
    title: "Data Security",
    content: `We take reasonable precautions to protect your personal information from unauthorised access, loss, misuse, or disclosure. Our website uses industry-standard encryption (HTTPS). Form submissions are processed via Formspree, a secure third-party service.

No method of internet transmission or electronic storage is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.`,
  },
  {
    id: "rights",
    title: "Your Rights",
    content: `Depending on your location, you may have the following rights in relation to your personal data:

— Right to access the personal data we hold about you
— Right to correct inaccurate or incomplete data
— Right to request deletion of your data
— Right to object to or restrict how we use your data
— Right to data portability

To exercise any of these rights, please contact us at info@hcworkforcesolutions.com. We will respond within 30 days.`,
  },
  {
    id: "cookies",
    title: "Cookies and Tracking",
    content: `Our website may use standard browser cookies or similar technologies to remember your preferences and analyse site traffic. We do not use cookies for advertising or cross-site tracking.

You can control or disable cookies through your browser settings at any time. Disabling cookies will not affect your ability to use the site.`,
  },
  {
    id: "third-party",
    title: "Third-Party Links",
    content: `Our website may contain links to third-party websites (such as LinkedIn, Facebook, or Instagram). We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies before providing any personal information.`,
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. When we do, we will update the "Last updated" date at the top of this page. We encourage you to review this policy periodically.

Continued use of our website or services after any changes constitutes acceptance of the updated policy.`,
  },
  {
    id: "contact",
    title: "Contact Us",
    content: `If you have any questions about this Privacy Policy, or if you would like to exercise any of your rights in relation to your personal data, please contact us:

HC Workforce Solutions LLC
Yerevan, Armenia
Email: info@hcworkforcesolutions.com
WhatsApp: +374 91 151795`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-brand-ivory pt-24 pb-20">
      {/* Header */}
      <div className="bg-brand-navy text-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
            Legal
          </p>
          <h1 className="font-serif text-4xl font-normal leading-snug mb-4">
            Privacy Policy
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
            This policy applies to all personal information collected through{" "}
            <strong>hcworkforcesolutions.com</strong>, our contact forms, email
            correspondence, and WhatsApp communications. We handle all data with
            care and full confidentiality, particularly for VIP and private
            household engagements.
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
            href="/terms-of-service"
            className="text-sm text-brand-navy font-medium hover:text-brand-gold transition-colors"
          >
            View Terms of Service →
          </Link>
        </div>
      </div>
    </main>
  );
}
