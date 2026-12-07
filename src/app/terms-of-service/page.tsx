import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | HC Workforce Solutions LLC",
  description:
    "Terms of Service for HC Workforce Solutions LLC. Governs the use of our recruitment and staffing services under Armenian law.",
};

const sections = [
  {
    id: "intro",
    title: "Introduction",
    content: `These Terms of Service ("Terms") govern your use of the HC Workforce Solutions LLC website (hcworkforcesolutions.com) and the recruitment and staffing services we provide. By accessing our website or engaging our services, you agree to be bound by these Terms.

HC Workforce Solutions LLC is a recruitment and staffing agency operating in Yerevan, Republic of Armenia. We connect employers and organisations with qualified candidates across a range of industries and service areas, including corporate and business support, hospitality and lifestyle, private household and estate staffing, and workforce and operations.

These Terms are governed by and construed in accordance with the laws of the Republic of Armenia.`,
  },
  {
    id: "services",
    title: "Our Services",
    content: `HC Workforce Solutions LLC provides recruitment and staffing services, including but not limited to:

— Permanent, temporary, and contract placement of candidates with employer clients
— Candidate sourcing, screening, assessment, and introduction to prospective employers
— Private household and estate staffing (housekeepers, private chefs, personal assistants, maintenance staff, gardeners, and related domestic roles)
— Hospitality staffing (hotels, restaurants, resorts, events, and lifestyle establishments)
— Corporate and business support staffing
— Workforce and operational staffing

We act as an intermediary between employers and candidates. We do not employ placed candidates directly unless otherwise stated in a separate written agreement. Final hiring decisions rest solely with the employer.`,
  },
  {
    id: "employer-terms",
    title: "Terms for Employers",
    content: `By engaging HC Workforce Solutions LLC as your staffing partner, you agree to the following:

Accuracy of information: You will provide accurate, complete, and lawful information about your organisation, the role you are recruiting for, working conditions, and applicable compensation.

Use of candidate information: Candidate information shared with you is provided solely for the purpose of evaluating their suitability for the specified role. You may not share, store, or use candidate personal data for any other purpose, nor disclose it to any third party without our prior written consent. This obligation survives the conclusion of any recruitment process.

Confidentiality: You will treat all information shared by HC Workforce Solutions LLC — including candidate profiles, agency processes, and pricing — as confidential.

Fees: Placement fees and terms are agreed separately in writing before any candidate introduction. Fees become payable upon acceptance of a candidate introduction, as defined in the agreed fee schedule.

Non-circumvention: If you, your organisation, or any associated party engages a candidate introduced by HC Workforce Solutions LLC — whether for the originally specified role or any other position — within 12 months of the date of introduction, the agreed placement fee applies in full. This obligation applies whether engagement occurs directly or through a third party.

Conduct: All interactions with candidates and with HC Workforce Solutions LLC must be lawful, respectful, and compliant with the Labour Code of the Republic of Armenia and any other applicable employment laws in your jurisdiction.

Replacement: Where a placement falls through within an agreed replacement period (as stated in your fee agreement), HC Workforce Solutions LLC will make reasonable efforts to source an alternative candidate at no additional placement fee.`,
  },
  {
    id: "candidate-terms",
    title: "Terms for Candidates",
    content: `By submitting your information to HC Workforce Solutions LLC — whether through our website, application portal, email, or WhatsApp — you agree to the following:

Accuracy: All information you provide — including work history, qualifications, identity details, and references — must be accurate and truthful. Providing false information may result in immediate disqualification from any active process and may be communicated to relevant parties where legally required.

Consent to introduction: You consent to HC Workforce Solutions LLC sharing your professional profile and relevant information with specific prospective employers for the purpose of a named recruitment process. You will be informed before any specific introduction to an employer is made.

Confidentiality: Details of employers and placement opportunities shared with you during a recruitment process are confidential. You may not disclose employer details, compensation packages, or any information designated as confidential to third parties without our prior written consent.

No fees to candidates: HC Workforce Solutions LLC does not charge fees to candidates for our recruitment services. Any party claiming to represent HC Workforce Solutions LLC and requesting payment from a candidate should be reported to us immediately at info@hcworkforcesolutions.com.

Communication preferences: By submitting your details, you consent to HC Workforce Solutions LLC contacting you by email or WhatsApp regarding relevant opportunities. You may withdraw this consent at any time.`,
  },
  {
    id: "confidential",
    title: "Confidential and VIP Engagements",
    content: `HC Workforce Solutions LLC handles private household, VIP, and high-profile placements with complete discretion. Where an engagement is designated as confidential:

— The employer's identity will not be disclosed to candidates beyond what is strictly necessary for the interview and placement process.
— The candidate's identity will not be disclosed to the employer beyond what is strictly necessary for the same process.
— Neither employer nor candidate will publicly reference, discuss, or share details of the engagement — including the nature of the role, the parties involved, or the terms of the placement — without the prior written consent of all parties.
— HC Workforce Solutions LLC will not reference any confidential engagement in marketing materials, case studies, or public communications without the explicit written consent of the employer.

Both parties to a confidential engagement are expected to maintain these standards indefinitely after the conclusion of the placement process.`,
  },
  {
    id: "website-use",
    title: "Website Use",
    content: `You may use our website for lawful purposes only. You agree not to:

— Use the website in any way that violates applicable Armenian law or the laws of your jurisdiction
— Attempt to gain unauthorised access to any part of the website or its supporting infrastructure
— Transmit unsolicited commercial communications (spam)
— Use automated tools, bots, or scraping software to copy or extract content from the website without our prior written permission
— Upload or transmit any malicious code, virus, or disruptive material

We reserve the right to restrict or suspend access to the website at our discretion without prior notice.`,
  },
  {
    id: "ip",
    title: "Intellectual Property",
    content: `All content on this website — including text, graphics, the HC Workforce Solutions LLC logo, page designs, and copy — is the property of HC Workforce Solutions LLC or its licensors, and is protected by applicable intellectual property laws of the Republic of Armenia and international treaties.

You may not reproduce, distribute, modify, or create derivative works from any content on this website without our prior written permission. Linking to our website's public pages is permitted without prior notice, provided it is done in a way that is fair and does not damage our reputation.`,
  },
  {
    id: "disclaimer",
    title: "Disclaimer of Warranties",
    content: `Our website and services are provided "as is" without warranties of any kind, either express or implied. We do not guarantee that:

— The website will be continuously available or free from technical errors
— Any specific employment outcome will result from using our services
— Any candidate introduced will remain employed for a specified period
— Information provided by candidates or employers is complete or accurate (accuracy is the responsibility of the respective party)

We make reasonable efforts to screen and verify candidates, but we cannot guarantee the suitability of any candidate for a specific role or working environment. The decision to engage a candidate rests entirely with the employer.`,
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    content: `To the fullest extent permitted by applicable Armenian law, HC Workforce Solutions LLC shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or services, including but not limited to:

— Loss of revenue, profits, or business opportunity
— Employment disputes between employers and placed candidates
— Loss of data or inability to access the website
— Any reliance on information provided through the website

Our total aggregate liability to you in connection with any services shall not exceed the total placement fees paid to us in relation to the specific engagement to which the claim relates.

Nothing in these Terms limits our liability for fraud, gross negligence, or any other matter that cannot be excluded under Armenian law.`,
  },
  {
    id: "data-protection",
    title: "Data Protection",
    content: `The collection, use, and protection of personal data in connection with these Terms and our services is governed by our Privacy Policy, which forms part of these Terms and is incorporated by reference.

We process personal data in accordance with the Law of the Republic of Armenia on Protection of Personal Data (Law HO-49-N, 18 May 2015). By engaging our services, employers and candidates consent to the processing of their personal data as described in the Privacy Policy.`,
  },
  {
    id: "governing-law",
    title: "Governing Law and Disputes",
    content: `These Terms are governed by and construed in accordance with the laws of the Republic of Armenia, including the Civil Code of the Republic of Armenia and the Labour Code of the Republic of Armenia where applicable.

Any dispute arising from or in connection with these Terms or our services shall, where possible, be resolved through good-faith negotiation between the parties. Where resolution is not possible through negotiation, disputes shall be subject to the exclusive jurisdiction of the competent courts of the Republic of Armenia.

Employers and candidates engaging with HC Workforce Solutions LLC from outside Armenia acknowledge that the laws of their own jurisdiction may also apply to their activities, and are responsible for complying with applicable local laws.`,
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    content: `We may update these Terms from time to time. When we do, we will update the "Last updated" date at the top of this page. Material changes will be communicated via our website.

Continued use of our website or services after changes are posted constitutes your acceptance of the updated Terms. If you do not agree to the updated Terms, please discontinue use of our services and contact us to request the deletion of your data.`,
  },
  {
    id: "contact",
    title: "Contact",
    content: `For questions about these Terms, or to report any concerns:

HC Workforce Solutions LLC
Yerevan, Republic of Armenia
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
            Last updated: December 2026 &nbsp;·&nbsp; Governed by the laws of the Republic of Armenia
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        {/* Intro notice */}
        <div className="bg-brand-gold/10 border border-brand-gold/30 rounded-xl p-5 mb-10">
          <p className="text-brand-navy text-sm leading-relaxed">
            These Terms apply to employers, candidates, and all visitors who use{" "}
            <strong>hcworkforcesolutions.com</strong> or engage HC Workforce
            Solutions LLC&apos;s recruitment and staffing services. These Terms are
            governed by Armenian law. We recommend consulting a qualified Armenian
            legal professional for advice specific to your circumstances.
          </p>
        </div>

        {/* Table of contents */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-4">
            Contents
          </p>
          <ol className="space-y-2 columns-2 gap-6">
            {sections.map((s, i) => (
              <li key={s.id} className="break-inside-avoid">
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
                <span className="text-brand-gold font-semibold text-xs mt-1 w-5 flex-shrink-0 font-mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-xl font-semibold text-brand-navy">{s.title}</h2>
              </div>
              <div className="ml-9 border-l-2 border-brand-gold/20 pl-5">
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

        {/* Footer nav */}
        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-brand-slate">
            Questions?{" "}
            <a
              href="mailto:info@hcworkforcesolutions.com"
              className="text-brand-gold hover:underline font-medium"
            >
              info@hcworkforcesolutions.com
            </a>{" "}
            or{" "}
            <Link href="/contact" className="text-brand-gold hover:underline font-medium">
              Contact page
            </Link>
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
