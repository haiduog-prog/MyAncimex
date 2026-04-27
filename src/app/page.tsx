import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HomeSlider } from "@/features/home/components/HomeSlider";

import { BrandShowcase } from "@/features/home/components/BrandShowcase";
import { CertificationsSection } from "@/features/home/components/CertificationsSection";
import { CategoriesSection } from "@/features/home/components/CategoriesSection";
import { MissionSection } from "@/features/home/components/MissionSection";
import { StorySection } from "@/features/home/components/StorySection";
import { FeatureHighlights } from "@/features/home/components/FeatureHighlights";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      
      <main className="flex-1 overflow-x-hidden">
        {/* Full Width Slider */}
        <HomeSlider />



        {/* Brand Showcase */}
        <BrandShowcase />

        {/* International Certifications */}
        <CertificationsSection />

        {/* Our Mission */}
        <MissionSection />

        {/* Brand Story */}
        <StorySection />

        {/* Categories Section */}
        <CategoriesSection />

        {/* Feature Highlights */}
        <FeatureHighlights />
      </main>

      <Footer />
    </div>
  );
}
