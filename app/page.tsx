import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import ServicesGrid from '@/components/sections/ServicesGrid';
import Stats from '@/components/sections/Stats';
import Values from '@/components/sections/Values';
import CTA from '@/components/sections/CTA';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <ServicesGrid />
      <Values />
      <CTA />
      <Footer />
    </main>
  );
}
