import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const logos = [
  { name: 'TechStart', id: 1 },
  { name: 'UrbanEats', id: 2 },
  { name: 'RetailPro', id: 3 },
  { name: 'SpaceHub', id: 4 },
  { name: 'BizConnect', id: 5 },
];

const LogoCarousel = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.fromTo(
        '.logo-heading',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.logo-track',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-gray-50 overflow-hidden">
      <div className="section-container">
        <p className="logo-heading text-center text-sm font-inter font-medium text-gray-500 uppercase tracking-wider mb-10">
          Trusted by leading brands
        </p>
      </div>

      {/* Carousel */}
      <div className="logo-track relative perspective-800">
        <div
          ref={trackRef}
          className="flex gap-16 animate-scroll hover:pause-animation"
          style={{
            width: 'fit-content',
            animation: 'scroll 25s linear infinite',
          }}
        >
          {/* First set */}
          {logos.map((logo) => (
            <div
              key={`first-${logo.id}`}
              className="flex-shrink-0 group cursor-pointer"
              style={{
                transform: 'rotateY(0deg)',
                transition: 'transform 0.3s ease',
              }}
            >
              <div className="w-40 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                <span className="font-sora font-bold text-xl text-gray-400 group-hover:text-dark transition-colors duration-300">
                  {logo.name}
                </span>
              </div>
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {logos.map((logo) => (
            <div
              key={`second-${logo.id}`}
              className="flex-shrink-0 group cursor-pointer"
              style={{
                transform: 'rotateY(0deg)',
                transition: 'transform 0.3s ease',
              }}
            >
              <div className="w-40 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                <span className="font-sora font-bold text-xl text-gray-400 group-hover:text-dark transition-colors duration-300">
                  {logo.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .hover\:pause-animation:hover {
          animation-play-state: paused !important;
        }
        
        .perspective-800 {
          perspective: 800px;
        }
      `}</style>
    </section>
  );
};

export default LogoCarousel;
