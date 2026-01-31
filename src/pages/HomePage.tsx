import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '../sections/Navigation';
import Hero from '../sections/Hero';
import LogoCarousel from '../sections/LogoCarousel';
import About from '../sections/About';
import Process from '../sections/Process';
import Features from '../sections/Features';
import Properties from '../sections/Properties';
import CTASection from '../sections/CTASection';
import Testimonials from '../sections/Testimonials';
import Footer from '../sections/Footer';

gsap.registerPlugin(ScrollTrigger);

const HomePage = () => {
  useEffect(() => {
    // Initialize scroll-triggered animations
    const sections = document.querySelectorAll('.animate-section');
    
    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0.9, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <LogoCarousel />
        <About />
        <Process />
        <Features />
        <Properties />
        <CTASection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
