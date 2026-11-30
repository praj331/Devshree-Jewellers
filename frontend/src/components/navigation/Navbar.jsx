import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu } from 'lucide-react';
import MobileMenu from './MobileMenu';

/**
 * Premium Luxury Navbar for Devshree Jewellers
 * Customer-focused navigation: Home, Collections, Bridal, Explore.
 * Transparent over hero, transitions to refined emerald glass on scroll.
 */
export default function Navbar({ onReplayIntro }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/collections' },
    { name: 'Bridal', path: '/bridal' },
    { name: 'Explore', path: '/explore' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-emerald-950/95 backdrop-blur-md py-3.5 border-b border-gold/15 shadow-lg'
            : 'bg-gradient-to-b from-emerald-950/90 via-emerald-950/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Left: Mobile Hamburger & Desktop Navigation Links */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-gold hover:text-gold-light focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Open mobile navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5" />
              </button>

              <nav className="hidden lg:flex items-center space-x-8" aria-label="Main Navigation">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`text-xs uppercase tracking-luxury font-medium transition-all duration-300 relative py-1 ${
                        isActive
                          ? 'text-gold'
                          : 'text-ivory/80 hover:text-gold'
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Center: Brand Identity Logo */}
            <div className="text-center">
              <Link
                to="/"
                className="group inline-flex flex-col items-center focus:outline-none"
                aria-label="Devshree Jewellers Home"
              >
                <span className="font-serif text-xl sm:text-2xl md:text-3xl text-ivory tracking-[0.18em] uppercase font-normal transition-colors group-hover:text-gold">
                  Devshree
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-editorial text-gold font-light mt-0.5">
                  Jewellers · Royal Heritage
                </span>
              </Link>
            </div>

            {/* Right: Customer Utilities (Search, Wishlist, Bag, Account) */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Link
                to="/search"
                className="p-2 text-ivory/85 hover:text-gold transition-colors focus:outline-none focus:ring-1 focus:ring-gold"
                aria-label="Search collections and products"
              >
                <Search className="w-4 h-4" />
              </Link>

              <Link
                to="/wishlist"
                className="p-2 text-ivory/85 hover:text-gold transition-colors focus:outline-none focus:ring-1 focus:ring-gold relative"
                aria-label="View saved wishlist"
              >
                <Heart className="w-4 h-4" />
                <span className="sr-only">Wishlist</span>
              </Link>

              <Link
                to="/cart"
                className="p-2 text-ivory/85 hover:text-gold transition-colors focus:outline-none focus:ring-1 focus:ring-gold relative"
                aria-label="View shopping bag"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="sr-only">Shopping Bag</span>
              </Link>

              <Link
                to="/account"
                className="hidden sm:inline-flex items-center space-x-1.5 pl-2 text-xs uppercase tracking-luxury text-gold hover:text-gold-light border-l border-gold/20 font-medium"
                aria-label="Sign In or View Account"
              >
                <User className="w-3.5 h-3.5" />
                <span className="text-[11px]">Sign In</span>
              </Link>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={navLinks}
        onReplayIntro={onReplayIntro}
      />
    </>
  );
}
