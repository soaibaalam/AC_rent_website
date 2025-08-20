import HeroCarousel from "@/components/hero-carousel"
import AboutSection from "@/components/about-section"
import ServicesSection from "@/components/services-section"
import ProcessSection from "@/components/process-section"
import WhyChooseUs from "@/components/why-choose-us"
import TestimonialsSection from "@/components/testimonials-section"
import ContactSection from "@/components/contact-section"
import FAQSection from "@/components/faq-section"
import LocationsSection from "@/components/locations-section"

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroCarousel />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <LocationsSection />
      <FAQSection />
      <ContactSection />
    </div>
  )
}

