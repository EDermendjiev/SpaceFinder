import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Ruler,
  Heart,
  Filter,
  X,
  ChevronDown,
  ArrowLeft,
  SlidersHorizontal,
  Building2,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Extended property data
const allProperties = [
  {
    id: 1,
    title: 'Downtown Retail Space',
    size: '2,500 sq ft',
    price: 3500,
    priceDisplay: '$3,500/mo',
    description: 'Perfect for boutique or café with high foot traffic',
    image: '/property-1.jpg',
    location: 'Downtown',
    type: 'Retail',
    featured: true,
  },
  {
    id: 2,
    title: 'Corner Restaurant Location',
    size: '4,000 sq ft',
    price: 5200,
    priceDisplay: '$5,200/mo',
    description: 'High foot traffic area with outdoor seating potential',
    image: '/property-2.jpg',
    location: 'Midtown',
    type: 'Restaurant',
    featured: true,
  },
  {
    id: 3,
    title: 'Modern Office Suite',
    size: '1,800 sq ft',
    price: 2800,
    priceDisplay: '$2,800/mo',
    description: 'Great for startups and tech companies',
    image: '/property-3.jpg',
    location: 'Tech District',
    type: 'Office',
    featured: false,
  },
  {
    id: 4,
    title: 'Warehouse Conversion',
    size: '6,000 sq ft',
    price: 4500,
    priceDisplay: '$4,500/mo',
    description: 'Trendy industrial space for creative businesses',
    image: '/property-4.jpg',
    location: 'Arts District',
    type: 'Warehouse',
    featured: true,
  },
  {
    id: 5,
    title: 'Main Street Shop',
    size: '1,200 sq ft',
    price: 2200,
    priceDisplay: '$2,200/mo',
    description: 'Charming storefront in historic district',
    image: '/property-5.jpg',
    location: 'Old Town',
    type: 'Retail',
    featured: false,
  },
  {
    id: 6,
    title: 'Premium Office Building',
    size: '3,500 sq ft',
    price: 6800,
    priceDisplay: '$6,800/mo',
    description: 'Executive suites with city views',
    image: '/property-1.jpg',
    location: 'Financial District',
    type: 'Office',
    featured: false,
  },
  {
    id: 7,
    title: 'Food Hall Space',
    size: '2,000 sq ft',
    price: 4200,
    priceDisplay: '$4,200/mo',
    description: 'Shared kitchen facilities included',
    image: '/property-2.jpg',
    location: 'Market District',
    type: 'Restaurant',
    featured: false,
  },
  {
    id: 8,
    title: 'Creative Studio',
    size: '1,500 sq ft',
    price: 2500,
    priceDisplay: '$2,500/mo',
    description: 'Natural light perfect for photographers',
    image: '/property-3.jpg',
    location: 'Arts District',
    type: 'Office',
    featured: false,
  },
  {
    id: 9,
    title: 'Showroom Space',
    size: '5,000 sq ft',
    price: 5800,
    priceDisplay: '$5,800/mo',
    description: 'Open floor plan with display windows',
    image: '/property-4.jpg',
    location: 'Design District',
    type: 'Retail',
    featured: true,
  },
  {
    id: 10,
    title: 'Cozy Café Spot',
    size: '900 sq ft',
    price: 1800,
    priceDisplay: '$1,800/mo',
    description: 'Intimate space perfect for coffee shop',
    image: '/property-5.jpg',
    location: 'University Area',
    type: 'Restaurant',
    featured: false,
  },
  {
    id: 11,
    title: 'Medical Office',
    size: '2,200 sq ft',
    price: 3900,
    priceDisplay: '$3,900/mo',
    description: 'Ready for healthcare professionals',
    image: '/property-1.jpg',
    location: 'Medical Center',
    type: 'Office',
    featured: false,
  },
  {
    id: 12,
    title: 'Pop-up Storefront',
    size: '600 sq ft',
    price: 1200,
    priceDisplay: '$1,200/mo',
    description: 'Flexible short-term lease options',
    image: '/property-2.jpg',
    location: 'Shopping District',
    type: 'Retail',
    featured: false,
  },
];

const locations = ['All', 'Downtown', 'Midtown', 'Tech District', 'Arts District', 'Old Town', 'Financial District', 'Market District', 'Design District', 'University Area', 'Medical Center', 'Shopping District'];
const types = ['All', 'Retail', 'Restaurant', 'Office', 'Warehouse'];
const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $2,000', min: 0, max: 2000 },
  { label: '$2,000 - $3,500', min: 2000, max: 3500 },
  { label: '$3,500 - $5,000', min: 3500, max: 5000 },
  { label: '$5,000+', min: 5000, max: Infinity },
];

const PropertiesPage = () => {
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement>(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0]);
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);


  // Filter properties
  const filteredProperties = allProperties.filter((property) => {
    const matchesSearch = 
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation = selectedLocation === 'All' || property.location === selectedLocation;
    const matchesType = selectedType === 'All' || property.type === selectedType;
    const matchesPrice = property.price >= selectedPriceRange.min && property.price <= selectedPriceRange.max;

    return matchesSearch && matchesLocation && matchesType && matchesPrice;
  });

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.properties-page-header',
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );

      // Search bar
      gsap.fromTo(
        '.search-bar',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.2 }
      );

      // Property cards
      gsap.fromTo(
        '.property-listing-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.3,
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [filteredProperties]);

  return (
    <div ref={pageRef} className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="section-container py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 bg-lime rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Building2 className="w-6 h-6 text-dark" />
              </div>
              <span className="font-sora font-bold text-xl text-dark">
                SpaceFinder
              </span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-dark hover:text-lime transition-colors font-medium"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="properties-page-header bg-dark text-white py-12 lg:py-16">
        <div className="section-container">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sora font-bold mb-4">
            Find Your Perfect Space
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Browse {allProperties.length}+ commercial properties available for rent. 
            Filter by location, type, and price to find exactly what you need.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="section-container -mt-8 relative z-10">
        <div className="search-bar bg-white rounded-2xl shadow-xl p-4 lg:p-6">
          {/* Search Input */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by keyword, location, or property type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-100 rounded-xl text-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime transition-all"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center justify-center gap-2 px-6 py-4 bg-gray-100 rounded-xl font-medium"
            >
              <Filter className="w-5 h-5" />
              Filters
              <ChevronDown className={`w-5 h-5 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Filters */}
          <div className={`mt-4 pt-4 border-t border-gray-100 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Location Filter */}
              <div className="flex-1">
                <label className="text-sm text-gray-500 mb-2 block">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full pl-12 pr-10 py-3 bg-gray-100 rounded-xl text-dark appearance-none focus:outline-none focus:ring-2 focus:ring-lime cursor-pointer"
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Type Filter */}
              <div className="flex-1">
                <label className="text-sm text-gray-500 mb-2 block">Property Type</label>
                <div className="relative">
                  <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full pl-12 pr-10 py-3 bg-gray-100 rounded-xl text-dark appearance-none focus:outline-none focus:ring-2 focus:ring-lime cursor-pointer"
                  >
                    {types.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Price Filter */}
              <div className="flex-1">
                <label className="text-sm text-gray-500 mb-2 block">Price Range</label>
                <div className="relative">
                  <select
                    value={selectedPriceRange.label}
                    onChange={(e) => {
                      const range = priceRanges.find((r) => r.label === e.target.value);
                      if (range) setSelectedPriceRange(range);
                    }}
                    className="w-full pl-4 pr-10 py-3 bg-gray-100 rounded-xl text-dark appearance-none focus:outline-none focus:ring-2 focus:ring-lime cursor-pointer"
                  >
                    {priceRanges.map((range) => (
                      <option key={range.label} value={range.label}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Clear Filters */}
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedLocation('All');
                    setSelectedType('All');
                    setSelectedPriceRange(priceRanges[0]);
                  }}
                  className="px-6 py-3 text-gray-500 hover:text-dark transition-colors flex items-center gap-2"
                >
                  <X className="w-5 h-5" />
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="section-container py-12">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-dark">{filteredProperties.length}</span> properties
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 hidden sm:inline">Sort by:</span>
            <select className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-lime cursor-pointer">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.map((property) => (
              <div
                key={property.id}
                className="property-listing-card group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-2">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    
                    {/* Price tag */}
                    <div className="absolute top-3 left-3 bg-lime px-3 py-1.5 rounded-full">
                      <span className="font-sora font-bold text-dark text-sm">
                        {property.priceDisplay}
                      </span>
                    </div>

                    {/* Featured badge */}
                    {property.featured && (
                      <div className="absolute top-3 right-14 bg-dark text-white px-3 py-1.5 rounded-full text-xs font-medium">
                        Featured
                      </div>
                    )}

                    {/* Favorite button */}
                    <button
                      onClick={() => toggleFavorite(property.id)}
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                        favorites.includes(property.id)
                          ? 'bg-lime'
                          : 'bg-white/90 backdrop-blur-sm hover:bg-lime'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favorites.includes(property.id)
                            ? 'fill-dark text-dark'
                            : 'text-dark'
                        }`}
                      />
                    </button>

                    {/* Location */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm font-medium">{property.location}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                        {property.type}
                      </span>
                    </div>
                    <h3 className="font-sora font-bold text-lg text-dark mb-2 group-hover:text-lime transition-colors">
                      {property.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {property.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-gray-500">
                        <Ruler className="w-4 h-4" />
                        <span className="text-sm">{property.size}</span>
                      </div>
                      <button className="text-sm font-medium text-dark hover:text-lime transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* No Results */
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-sora font-bold text-dark mb-2">
              No properties found
            </h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your filters or search query
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedLocation('All');
                setSelectedType('All');
                setSelectedPriceRange(priceRanges[0]);
              }}
              className="btn-primary"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-lime py-16">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-sora font-bold text-dark mb-4">
              Have a Property to List?
            </h2>
            <p className="text-dark/70 mb-8">
              Join thousands of property owners who trust SpaceFinder to find qualified tenants.
            </p>
            <button className="bg-dark text-white px-8 py-4 rounded-full font-sora font-semibold inline-flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              List Your Property
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white py-12">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-lime rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-dark" />
              </div>
              <span className="font-sora font-bold text-xl">SpaceFinder</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2024 SpaceFinder. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PropertiesPage;
