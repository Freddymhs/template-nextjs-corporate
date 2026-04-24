import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { CTABanner } from "@/components/home/CTABanner";

// Static generation — no dynamic data, rendered at build time
export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesPreview />
      <CTABanner />
    </>
  );
}
