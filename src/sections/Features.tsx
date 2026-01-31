import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Search,
  MessageCircle,
  Video,
  FileText,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Smart Search',
    description: 'Filter by location, size, price, and business type to find your perfect match.',
    icon: Search,
    rotation: -2,
  },
  {
    title: 'Direct Messaging',
    description: 'Chat with property owners instantly and schedule viewings.',
    icon: MessageCircle,
    rotation: 0,
    tall: true,
  },
  {
    title: 'Virtual Tours',
    description: 'Explore spaces from anywhere with immersive 3D tours.',
    icon: Video,
    rotation: 2,
  },
  {
    title: 'Document Sharing',
    description: 'Securely exchange leases, contracts, and important documents.',
    icon: FileText,
    rotation: -1,
  },
  {
    title: 'Analytics Dashboard',
    description: 'Track views, inquiries, and engagement on your listings.',
    icon: BarChart3,
    rotation: 0,
  },
  {
    title: 'Verified Listings',
    description: 'All properties are personally verified for your peace of mind.',
    icon: ShieldCheck,
    rotation: 1,
  },
];

const Features = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        '.features-heading span',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Subheading
      gsap.fromTo(
        '.features-subheading',
        { y: 30, opacity: 0 },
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

      // Feature cards with 3D flip
      features.forEach((_, index) => {
        gsap.fromTo(
          `.feature-card-${index}`,
          { rotateY: index % 2 === 0 ? -90 : 90, opacity: 0 },
          {
            rotateY: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            delay: 0.3 + index * 0.1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
            },
          }
        );
      });

      // Icons pop
      gsap.fromTo(
        '.feature-icon',
        { scale: 0, rotate: -180 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(2)',
          delay: 0.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headingWords = ['Everything', 'You', 'Need'];

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-24 lg:py-32"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="features-heading text-3xl sm:text-4xl lg:text-5xl font-sora font-bold text-dark mb-4">
            {headingWords.map((word, index) => (
              <span key={index} className="inline-block mr-2">
                {word}
              </span>
            ))}
          </h2>
          <p className="features-subheading text-gray-600 text-lg max-w-md mx-auto">
            Powerful tools to find or list commercial spaces
          </p>
        </div>

        {/* Features Grid */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          style={{ perspective: '1000px' }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`feature-card-${index} group preserve-3d`}
                style={{
                  transform: `rotateY(${feature.rotation}deg)`,
                  transformOrigin: 'center center',
                }}
              >
                <div
                  className={`bg-white rounded-2xl p-6 lg:p-8 border-2 border-transparent transition-all duration-300 hover:border-lime hover:-translate-y-3 hover:shadow-card-hover ${
                    feature.tall ? 'lg:py-12' : ''
                  }`}
                >
                  {/* Icon */}
                  <div className="feature-icon w-14 h-14 bg-lime/20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:bg-lime">
                    <Icon className="w-7 h-7 text-dark" />
                  </div>

                  {/* Content */}
                  <h3 className="font-sora font-bold text-xl text-dark mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
