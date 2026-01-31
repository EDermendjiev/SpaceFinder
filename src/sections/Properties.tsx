import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';
import { MapPin, Ruler, ArrowRight, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const properties = [
  {
    id: 1,
    title: 'Downtown Retail Space',
    size: '2,500 sq ft',
    price: '$3,500/mo',
    description: 'Perfect for boutique or café',
    image: '/property-1.jpg',
    location: 'Downtown',
  },
  {
    id: 2,
    title: 'Corner Restaurant Location',
    size: '4,000 sq ft',
    price: '$5,200/mo',
    description: 'High foot traffic area',
    image: '/property-2.jpg',
    location: 'Midtown',
  },
  {
    id: 3,
    title: 'Modern Office Suite',
    size: '1,800 sq ft',
    price: '$2,800/mo',
    description: 'Great for startups',
    image: '/property-3.jpg',
    location: 'Tech District',
  },
  {
    id: 4,
    title: 'Warehouse Conversion',
    size: '6,000 sq ft',
    price: '$4,500/mo',
    description: 'Trendy industrial space',
    image: '/property-4.jpg',
    location: 'Arts District',
  },
  {
    id: 5,
    title: 'Main Street Shop',
    size: '1,200 sq ft',
    price: '$2,200/mo',
    description: 'Charming storefront',
    image: '/property-5.jpg',
    location: 'Old Town',
  },
];

const Properties = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        '.properties-heading',
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Subheading
      gsap.fromTo(
        '.properties-subheading',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Cards stagger
      gsap.fromTo(
        '.property-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.4,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );

      // CTA button
      gsap.fromTo(
        '.properties-cta',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          delay: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToAllProperties = () => {
    navigate('/properties');
  };

  return (
    <section
      id="properties"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-gray-50"
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <h2 className="properties-heading text-3xl sm:text-4xl lg:text-5xl font-sora font-bold text-dark mb-4">
              Featured Spaces
            </h2>
            <p className="properties-subheading text-gray-600 text-lg max-w-md">
              Discover prime locations ready for your business
            </p>
          </div>
          <button 
            onClick={goToAllProperties}
            className="properties-cta mt-6 sm:mt-0 btn-secondary group text-sm self-start"
          >
            View All Properties
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Properties Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 custom-scrollbar snap-x snap-mandatory"
          style={{ perspective: '1200px' }}
        >
          {properties.map((property, index) => (
            <div
              key={property.id}
              className="property-card flex-shrink-0 w-80 sm:w-96 snap-start preserve-3d"
              style={{
                transform: `rotateY(${(index - 2) * 2}deg)`,
              }}
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-3 group">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  
                  {/* Price tag */}
                  <div className="absolute top-4 left-4 bg-lime px-4 py-2 rounded-full">
                    <span className="font-sora font-bold text-dark text-sm">
                      {property.price}
                    </span>
                  </div>

                  {/* Favorite button */}
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:bg-lime hover:scale-110">
                    <Heart className="w-5 h-5 text-dark" />
                  </button>

                  {/* Location */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">{property.location}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-sora font-bold text-xl text-dark mb-2">
                    {property.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{property.description}</p>
                  
                  <div className="flex items-center gap-2 text-gray-500">
                    <Ruler className="w-4 h-4" />
                    <span className="text-sm">{property.size}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;
