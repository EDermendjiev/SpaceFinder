import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Building, UserPlus } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background gradient reveal
      gsap.fromTo(
        '.hero-bg',
        { opacity: 0, scale: 1.1 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }
      );

      // Headline word animation
      gsap.fromTo(
        '.hero-word',
        { opacity: 0, rotateX: -90, y: 40 },
        {
          opacity: 1,
          rotateX: 0,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.2,
        }
      );

      // Description fade
      gsap.fromTo(
        '.hero-description',
        { opacity: 0, filter: 'blur(10px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power2.out', delay: 0.6 }
      );

      // CTA buttons
      gsap.fromTo(
        '.hero-cta-primary',
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)', delay: 0.8 }
      );

      gsap.fromTo(
        '.hero-cta-secondary',
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out', delay: 0.9 }
      );

      // Hero image 3D rise
      gsap.fromTo(
        '.hero-image',
        { opacity: 0, y: 100, rotateY: 15 },
        { opacity: 1, y: 0, rotateY: -2, duration: 1, ease: 'power3.out', delay: 0.4 }
      );

      // Decorative dot
      gsap.fromTo(
        '.hero-dot',
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', delay: 1 }
      );

      // Floating animation for image
      gsap.to('.hero-image', {
        y: -15,
        duration: 6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Dot pulse
      gsap.to('.hero-dot', {
        scale: 1.1,
        opacity: 0.7,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const goToProperties = () => {
    navigate('/properties');
  };

  const goToSignUp = () => {
    navigate('/signup');
  };

  const headlineWords = ['Find', 'Your', 'Perfect', 'Commercial', 'Space'];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background gradient mesh */}
      <div className="hero-bg absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 20% 30%, rgba(242, 254, 111, 0.12) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(0, 0, 0, 0.03) 0%, transparent 50%)',
          }}
        />
      </div>

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Column */}
          <div
            ref={contentRef}
            className="perspective-1200"
          >
            <div
              className="preserve-3d"
              style={{ transform: 'rotateY(-2deg)', transformOrigin: 'left center' }}
            >
              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-sora font-bold text-dark leading-tight mb-6">
                {headlineWords.map((word, index) => (
                  <span
                    key={index}
                    className="hero-word inline-block mr-3 sm:mr-4"
                    style={{ transformOrigin: 'center bottom' }}
                  >
                    {word}
                  </span>
                ))}
              </h1>

              {/* Description */}
              <p className="hero-description text-base sm:text-lg text-gray-600 max-w-xl mb-8 leading-relaxed">
                Connect with property owners and entrepreneurs. Whether you&apos;re launching
                a pizza shop, retail store, or office space—discover locations that match
                your vision.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={goToProperties}
                  className="hero-cta-primary btn-primary group"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Explore Spaces
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <button 
                  onClick={goToSignUp}
                  className="hero-cta-secondary btn-secondary group"
                >
                  <UserPlus className="w-5 h-5 mr-2" />
                  Get Started Free
                </button>
              </div>

              {/* Stats */}
              <div className="hero-description mt-12 flex flex-wrap gap-8">
                <div>
                  <p className="text-3xl sm:text-4xl font-sora font-bold text-dark">2,500+</p>
                  <p className="text-sm text-gray-500 mt-1">Spaces Listed</p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-sora font-bold text-dark">1,200+</p>
                  <p className="text-sm text-gray-500 mt-1">Happy Businesses</p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-sora font-bold text-dark">98%</p>
                  <p className="text-sm text-gray-500 mt-1">Success Rate</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div
            ref={imageRef}
            className="relative perspective-1200"
          >
            <div
              className="hero-image preserve-3d relative"
              style={{
                transform: 'perspective(1200px) rotateY(2deg) translateZ(50px)',
                boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
                borderRadius: '24px',
                overflow: 'hidden',
              }}
            >
              <img
                src="/hero-image.jpg"
                alt="Entrepreneurs collaborating"
                className="w-full h-auto object-cover"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating decorative dot */}
            <div
              className="hero-dot absolute -bottom-4 -right-4 w-20 h-20 bg-lime rounded-full"
              style={{ boxShadow: '0 0 30px rgba(242, 254, 111, 0.6)' }}
            />

            {/* Floating badge */}
            <div className="absolute -left-6 top-1/4 bg-white rounded-2xl shadow-xl p-4 animate-float-slow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-lime/20 rounded-xl flex items-center justify-center">
                  <Building className="w-6 h-6 text-dark" />
                </div>
                <div>
                  <p className="font-sora font-semibold text-dark">New Listing</p>
                  <p className="text-sm text-gray-500">Downtown Retail</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
