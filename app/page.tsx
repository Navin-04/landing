import Header from '@/components/header/Header';
import Hero from '@/components/hero/Hero';
import Trust from '@/components/trust/Trust';
import Problem from '@/components/problem/Problem';
import Solution from '@/components/solution/Solution';
import Architecture from '@/components/architecture/Architecture';
import Features from '@/components/features/Features';
import Developer from '@/components/developer/Developer';
import Security from '@/components/security/Security';
import ROI from '@/components/roi/ROI';
import Industries from '@/components/industries/Industries';
import CTA from '@/components/cta/CTA';
import Footer from '@/components/footer/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trust />
        <Problem />
        <Solution />
        <Architecture />
        <Features />
        <Developer />
        <Security />
        <ROI />
        <Industries />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
