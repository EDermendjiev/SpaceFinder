import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background wipe
      gsap.fromTo(
        '.cta-bg',
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Heading character cascade
      gsap.fromTo(
        '.cta-heading span',
        { y: 50, rotate: 10, opacity: 0 },
        {
          y: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.03,
          ease: 'power3.out',
          delay: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Body text
      gsap.fromTo(
        '.cta-body',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          delay: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Primary CTA bounce
      gsap.fromTo(
        '.cta-primary',
        { scale: 0 },
        {
          scale: 1,
          duration: 0.5,
          ease: 'back.out(1.7)',
          delay: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Secondary CTA slide
      gsap.fromTo(
        '.cta-secondary',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power3.out',
          delay: 0.9,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Image 3D swing
      gsap.fromTo(
        '.cta-image',
        { rotateY: 30, x: 100, opacity: 0 },
        {
          rotateY: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: 0.4,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Parallax on scroll
      gsap.to('.cta-image', {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToProperties = () => {
    navigate('/properties');
  };

  const headingText = 'Ready to Find Your Space?';

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 relative overflow-hidden">
      {/* Yellow Background */}
      <div
        className="cta-bg absolute inset-0 bg-lime"
        style={{
          clipPath: 'inset(0 0% 0 0)',
        }}
      />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="cta-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-sora font-bold text-dark mb-6">
              {headingText.split('').map((char, index) => (
                <span key={index} className="inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h2>
            <p className="cta-body text-dark/80 text-lg max-w-lg mb-8 leading-relaxed">
              Join thousands of entrepreneurs who found their perfect location through
              SpaceFinder. Start your journey today.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={goToProperties}
                className="cta-primary bg-dark text-white px-8 py-4 rounded-full font-sora font-semibold inline-flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button className="cta-secondary border-2 border-dark text-dark px-8 py-4 rounded-full font-sora font-semibold inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-dark/10">
                <Phone className="w-5 h-5" />
                Contact Sales
              </button>
            </div>
          </div>

          {/* Image */}
          <div
            className="cta-image relative perspective-1200"
            style={{ transform: 'perspective(1200px) rotateY(-3deg)' }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/hero-image.jpg"
                alt="Happy entrepreneurs"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-dark rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-white rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
