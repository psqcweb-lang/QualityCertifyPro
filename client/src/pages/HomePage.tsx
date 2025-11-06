import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import BlogsSection from "@/components/BlogsSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <ServicesSection />
      <TestimonialsSection />
      <BlogsSection />
      <GallerySection />
    </div>
  );
}
