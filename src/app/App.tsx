import ScrollCanvasBackground from '@/components/background/ScrollCanvasBackground';
import Header from '@/components/layout/Header';
import Hero from '@/components/hero/Hero';
import ConceptSection from '@/components/concept/ConceptSection';
import ExperiencesSection from '@/components/experiences/ExperiencesSection';
import TestimonialsSection from '@/components/testimonials/TestimonialsSection';
import ContactSection from '@/components/contact/ContactSection';
import Footer from '@/components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-transparent text-white font-sans selection:bg-white selection:text-black flex flex-col justify-between relative">
      <ScrollCanvasBackground />
      <Header />
      <Hero />
      <ConceptSection />
      <ExperiencesSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
