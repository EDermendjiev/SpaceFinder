import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Restaurant Owner',
    avatar: '/avatar-1.jpg',
    content:
      'Found the perfect location for my bistro in just 2 weeks. The platform made it so easy to connect with property owners directly. Highly recommend!',
    rating: 5,
  },
  {
    id: 2,
    name: 'James Kennedy',
    role: 'Property Manager',
    avatar: '/avatar-2.jpg',
    content:
      "We've listed over 50 properties and seen a 300% increase in qualified inquiries. SpaceFinder is a game-changer for property owners.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Lisa Thompson',
    role: 'Retail Entrepreneur',
    avatar: '/avatar-3.jpg',
    content:
      "The smart search helped me find exactly what I needed. I couldn't be happier with my new storefront. The whole process was seamless.",
    rating: 5,
  },
  {
    id: 4,
    name: 'Michael Rodriguez',
    role: 'Cafe Owner',
    avatar: '/avatar-4.jpg',
    content:
      'From search to signed lease in under a month. The direct messaging feature saved us so much time. Highly recommend for any business owner.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Emma Wilson',
    role: 'Salon Owner',
    avatar: '/avatar-5.jpg',
    content:
      'The virtual tour feature saved me so much time. Found my dream location without endless site visits. Absolutely love this platform!',
    rating: 5,
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        '.testimonials-heading span',
        { y: 40, opacity: 0 },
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
        '.testimonials-subheading',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Active card
      gsap.fromTo(
        '.testimonial-active',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.4,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Side cards
      gsap.fromTo(
        '.testimonial-side',
        { opacity: 0 },
        {
          opacity: 0.6,
          duration: 0.6,
          ease: 'power2.out',
          delay: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Pagination dots
      gsap.fromTo(
        '.testimonial-dot',
        { scale: 0 },
        {
          scale: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: 'back.out(2)',
          delay: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    const normalizedDiff =
      diff > testimonials.length / 2
        ? diff - testimonials.length
        : diff < -testimonials.length / 2
        ? diff + testimonials.length
        : diff;

    if (normalizedDiff === 0) {
      return {
        transform: 'translateX(0) scale(1) rotateY(0deg)',
        opacity: 1,
        zIndex: 3,
      };
    } else if (Math.abs(normalizedDiff) === 1) {
      return {
        transform: `translateX(${normalizedDiff * 120}%) scale(0.85) rotateY(${-normalizedDiff * 15}deg)`,
        opacity: 0.6,
        zIndex: 2,
      };
    } else {
      return {
        transform: `translateX(${normalizedDiff * 200}%) scale(0.7) rotateY(${-normalizedDiff * 30}deg)`,
        opacity: 0,
        zIndex: 1,
      };
    }
  };

  const headingWords = ['What', 'Our', 'Users', 'Say'];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-gray-50 overflow-hidden"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="testimonials-heading text-3xl sm:text-4xl lg:text-5xl font-sora font-bold text-dark mb-4">
            {headingWords.map((word, index) => (
              <span key={index} className="inline-block mr-2">
                {word}
              </span>
            ))}
          </h2>
          <p className="testimonials-subheading text-gray-600 text-lg max-w-md mx-auto">
            Success stories from entrepreneurs and property owners
          </p>
        </div>

        {/* 3D Carousel */}
        <div
          className="relative h-[500px] flex items-center justify-center"
          style={{ perspective: '1000px' }}
        >
          {/* Cards */}
          <div className="relative w-full max-w-xl preserve-3d">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 transition-all duration-500 ease-out ${
                  index === activeIndex ? 'testimonial-active' : 'testimonial-side'
                }`}
                style={getCardStyle(index)}
              >
                <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-10 h-full">
                  {/* Quote icon */}
                  <div className="w-12 h-12 bg-lime/20 rounded-xl flex items-center justify-center mb-6 animate-float-slow">
                    <Quote className="w-6 h-6 text-dark" />
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-lime text-lime" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-dark text-lg leading-relaxed mb-8">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-lime transition-transform duration-300 hover:scale-110"
                    />
                    <div>
                      <p className="font-sora font-bold text-dark">
                        {testimonial.name}
                      </p>
                      <p className="text-gray-500 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation buttons */}
          <button
            onClick={goToPrev}
            className="absolute left-4 lg:left-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-lime hover:scale-110 z-10"
          >
            <ChevronLeft className="w-6 h-6 text-dark" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 lg:right-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-lime hover:scale-110 z-10"
          >
            <ChevronRight className="w-6 h-6 text-dark" />
          </button>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`testimonial-dot w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-lime w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
