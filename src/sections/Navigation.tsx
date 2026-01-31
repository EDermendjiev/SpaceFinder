import { useState, useEffect } from 'react';
import { Menu, X, Building2, User } from 'lucide-react';
import { gsap } from 'gsap';
import { useNavigate, useLocation } from 'react-router-dom';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      '.nav-item',
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.3 }
    );
  }, []);

  const navLinks = [
    { name: 'How It Works', href: '#process' },
    { name: 'Features', href: '#features' },
    { name: 'Properties', href: '#properties' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  const scrollToSection = (href: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const goToProperties = () => {
    navigate('/properties');
    setIsMobileMenuOpen(false);
  };

  const goToSignIn = () => {
    navigate('/signin');
    setIsMobileMenuOpen(false);
  };

  const goToSignUp = () => {
    navigate('/signup');
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-lg shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => navigate('/')}
            className="nav-item flex items-center gap-2 group"
          >
            <div className="w-10 h-10 bg-lime rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Building2 className="w-6 h-6 text-dark" />
            </div>
            <span className={`font-sora font-bold text-xl transition-colors duration-300 ${isScrolled ? 'text-dark' : 'text-dark'}`}>
              SpaceFinder
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className={`nav-item font-inter font-medium text-sm transition-all duration-300 hover:text-lime relative group ${
                  isScrolled ? 'text-dark' : 'text-dark'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button 
              onClick={goToSignIn}
              className="nav-item px-5 py-2.5 text-dark font-inter font-medium text-sm hover:text-lime transition-colors duration-300"
            >
              Log In
            </button>
            <button 
              onClick={goToSignUp}
              className="nav-item btn-primary text-sm py-2.5 px-5"
            >
              <User className="w-4 h-4 mr-2" />
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden nav-item p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-dark" />
            ) : (
              <Menu className="w-6 h-6 text-dark" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isMobileMenuOpen ? 'max-h-[500px] mt-4' : 'max-h-0'
          }`}
        >
          <div className="bg-white rounded-2xl shadow-xl p-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left font-inter font-medium text-dark hover:text-lime transition-colors py-2"
              >
                {link.name}
              </button>
            ))}
            <hr className="border-gray-200" />
            <button 
              onClick={goToProperties}
              className="block w-full text-left font-inter font-medium text-dark hover:text-lime transition-colors py-2"
            >
              Browse Spaces
            </button>
            <button 
              onClick={goToSignIn}
              className="block w-full text-left font-inter font-medium text-dark hover:text-lime transition-colors py-2"
            >
              Log In
            </button>
            <button 
              onClick={goToSignUp}
              className="w-full btn-primary text-sm py-3"
            >
              Sign Up Free
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
