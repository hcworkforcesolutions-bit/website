import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://hcworkforcesolutions.com"),
  title: {
    default: "HC Workforce Solutions LLC | Staffing & Recruitment Agency Armenia",
    template: "%s | HC Workforce Solutions LLC",
  },
  description:
    "HC Workforce Solutions LLC — Armenia-based staffing and workforce solutions partner now serving European markets. Qualified personnel for hospitality, healthcare, retail, corporate, industrial, VIP household, and more.",
  keywords: [
    "Workforce Solutions Armenia",
    "Staffing Agency Armenia",
    "Recruitment Agency Armenia",
    "International Staffing Agency",
    "Staffing Agency Europe",
    "Armenian Staffing Europe",
    "Corporate Staffing Armenia",
    "Hotel Staffing Armenia",
    "Healthcare Staffing Armenia",
    "Housekeeping Staffing Armenia",
    "VIP Household Staffing",
    "Private Chef Placement",
    "Facility Support Staffing Armenia",
    "Workforce Management Armenia",
    "Staff Placement Armenia",
    "Business Staffing Solutions Armenia",
    "Yerevan Staffing Agency",
    "Armenia HR Solutions",
    "European Market Staffing",
  ],
  authors: [{ name: "HC Workforce Solutions LLC" }],
  creator: "HC Workforce Solutions LLC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hcworkforcesolutions.com",
    siteName: "HC Workforce Solutions LLC",
    title: "HC Workforce Solutions LLC | Staffing Agency Armenia & Europe",
    description:
      "Armenia-based staffing solutions now serving European markets. Qualified personnel for hospitality, healthcare, retail, corporate, VIP household, and more.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HC Workforce Solutions LLC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HC Workforce Solutions LLC | Staffing Agency Armenia",
    description:
      "Armenia's trusted workforce and staffing solutions partner. Connecting People • Supporting Families • Empowering Businesses.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "HC Workforce Solutions LLC",
  description:
    "Armenia's trusted staffing and workforce solutions partner. Connecting qualified talent with businesses across every sector.",
  url: "https://hcworkforcesolutions.com",
  telephone: "+37491151795",
  email: "info@hcworkforcesolutions.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Yerevan",
    addressCountry: "AM",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "14:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/HCWorkforceSolutionsLLC",
    "https://www.instagram.com/hcworkforcesolutions.am/",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
