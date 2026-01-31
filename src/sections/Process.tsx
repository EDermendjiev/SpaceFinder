import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Search, MessageSquare, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Create Your Profile',
    description: 'Sign up and tell us about your business needs and preferences.',
    icon: User,
  },
  {
    number: '02',
    title: 'Browse or List',
    description: 'Search for spaces or post your property for others to discover.',
    icon: Search,
  },
  {
    number: '03',
    title: 'Connect Directly',
    description: 'Message owners and schedule viewings at your convenience.',
    icon: MessageSquare,
  },
  {
    number: '04',
    title: 'Secure Your Space',
    description: 'Close the deal and start your business journey.',
    icon: CheckCircle,
  },
];

const Process = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        '.process-heading span',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Subheading
      gsap.fromTo(
        '.process-subheading',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Progress line draw
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'power3.out',
          delay: 0.4,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Step cards
      steps.forEach((_, index) => {
        const direction = index % 2 === 0 ? -100 : 100;
        gsap.fromTo(
          `.step-card-${index}`,
          { x: direction, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: `.step-card-${index}`,
              start: 'top 80%',
            },
          }
        );
      });

      // Number badges
      gsap.fromTo(
        '.step-number',
        { scale: 0 },
        {
          scale: 1,
          duration: 0.5,
          stagger: 0.15,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headingText = 'How It Works';

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-gray-50"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="process-heading text-3xl sm:text-4xl lg:text-5xl font-sora font-bold text-dark mb-4">
            {headingText.split('').map((char, index) => (
              <span key={index} className="inline-block">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h2>
          <p className="process-subheading text-gray-600 text-lg max-w-md mx-auto">
            Four simple steps to your perfect space
          </p>
        </div>

        {/* Steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Progress Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 hidden lg:block">
            <div
              ref={progressRef}
              className="w-full h-full rounded-full origin-top"
              style={{
                background: 'linear-gradient(to bottom, #f2fe6f, #000)',
              }}
            />
          </div>

          {/* Step Cards */}
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`step-card-${index} relative lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center ${
                    index > 0 ? 'lg:mt-8' : ''
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`${
                      isEven ? 'lg:pr-16 lg:text-right' : 'lg:col-start-2 lg:pl-16'
                    }`}
                  >
                    <div
                      className={`bg-white rounded-2xl p-6 lg:p-8 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-2 ${
                        isEven ? 'lg:ml-auto' : ''
                      }`}
                      style={{ maxWidth: '400px' }}
                    >
                      <div
                        className={`flex items-center gap-4 mb-4 ${
                          isEven ? 'lg:flex-row-reverse' : ''
                        }`}
                      >
                        <div className="w-12 h-12 bg-lime/20 rounded-xl flex items-center justify-center">
                          <Icon className="w-6 h-6 text-dark" />
                        </div>
                        <span className="step-number w-10 h-10 bg-lime rounded-full flex items-center justify-center font-sora font-bold text-dark text-sm">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="font-sora font-bold text-xl text-dark mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Center dot for desktop */}
                  <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 bg-lime rounded-full shadow-glow" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
