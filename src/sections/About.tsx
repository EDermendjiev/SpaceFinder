import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  'Direct owner connections',
  'Verified property listings',
  'Smart matching algorithm',
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image clip reveal
      gsap.fromTo(
        '.about-image',
        { clipPath: 'inset(100% 0 0 0)', scale: 1.1 },
        {
          clipPath: 'inset(0% 0 0 0)',
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Content card slide
      gsap.fromTo(
        '.about-card',
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Heading word split
      gsap.fromTo(
        '.about-heading span',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power3.out',
          delay: 0.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Body text
      gsap.fromTo(
        '.about-body',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          delay: 0.7,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Features stagger
      gsap.fromTo(
        '.about-feature',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Checkmark pop
      gsap.fromTo(
        '.about-check',
        { scale: 0, rotate: -180 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: 'back.out(2)',
          delay: 0.9,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // CTA rise
      gsap.fromTo(
        '.about-cta',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'back.out(1.7)',
          delay: 1.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Parallax on scroll
      gsap.to('.about-image', {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.about-card', {
        y: 30,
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

  const headingWords = ['Why', 'Choose', 'SpaceFinder?'];

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 overflow-hidden">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-0 items-center">
          {/* Image */}
          <div className="relative lg:pr-0">
            <div
              className="about-image relative rounded-3xl overflow-hidden"
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src="/about-image.jpg"
                alt="Collaboration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
            </div>
          </div>

          {/* Content Card */}
          <div className="lg:-ml-16 relative z-10">
            <div className="about-card bg-white rounded-3xl shadow-xl p-8 lg:p-10 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              {/* Heading */}
              <h2 className="about-heading text-3xl sm:text-4xl lg:text-5xl font-sora font-bold text-dark mb-6">
                {headingWords.map((word, index) => (
                  <span key={index} className="inline-block mr-2">
                    {word}
                  </span>
                ))}
              </h2>

              {/* Body */}
              <p className="about-body text-gray-600 text-base lg:text-lg leading-relaxed mb-8">
                We&apos;ve revolutionized how entrepreneurs find commercial spaces. Our
                platform connects you directly with property owners, eliminating
                middlemen and streamlining your search process.
              </p>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <li key={index} className="about-feature flex items-center gap-3">
                    <div className="about-check w-6 h-6 bg-lime rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-dark" />
                    </div>
                    <span className="font-inter text-dark">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button className="about-cta btn-primary group text-sm">
                Learn More About Us
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
