import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import ServiceCategories from "@/components/home/ServiceCategories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import EliteClients from "@/components/home/EliteClients";
import HowItWorksPreview from "@/components/home/HowItWorksPreview";
import Testimonials from "@/components/home/Testimonials";
import EmployerCTA from "@/components/home/EmployerCTA";

export const metadata: Metadata = {
  title: "HC Workforce Solutions LLC | Recruitment & Staffing Agency Armenia",
  description:
    "Exceptional People. Lasting Partnerships. HC Workforce Solutions is a recruitment and staffing partner based in Yerevan, Armenia, connecting businesses, hospitality establishments and private households with carefully selected professionals.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServiceCategories />
      <WhyChooseUs />
      <EliteClients />
      <HowItWorksPreview />
      <Testimonials />
      <EmployerCTA />
    </>
  );
}
