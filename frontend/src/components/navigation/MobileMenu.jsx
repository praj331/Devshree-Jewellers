import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, User, Heart, ShoppingBag, Search, Sparkles } from 'lucide-react';

/**
 * Responsive Mobile Menu Drawer for Devshree Jewellers
 */
export default function MobileMenu({ isOpen, onClose, navLinks, onReplayIntro }) {
  const location = useLocation();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-emerald-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Content */}
      <div className="relative w-4/5 max-w-sm bg-emerald-950 border-r border-gold/20 text-ivory h-full shadow-2xl flex flex-col justify-between p-6 z-10 overflow-y-auto">
        
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-gold/15">
            <div>
              <span className="font-serif text-xl text-ivory tracking-luxury uppercase">
                Devshree
              </span>
              <p className="text-[9px] uppercase tracking-editorial text-gold">
                The Royal Edit
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-gold hover:text-ivory focus:outline-none focus:ring-1 focus:ring-gold"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-8 flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={onClose}
                  className={`text-base font-serif tracking-luxury uppercase py-2 transition-colors flex items-center justify-between ${
                    isActive ? 'text-gold font-semibold' : 'text-ivory/80 hover:text-gold'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="text-gold text-xs">✦</span>}
                </Link>
              );
            })}
          </nav>

          {/* Quick Category Access */}
          <div className="mt-8 pt-6 border-t border-gold/15">
            <p className="text-[10px] uppercase tracking-editorial text-gold mb-3 font-semibold">
              Curated Collections
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-ivory/70">
              <Link to="/collections?category=necklaces" onClick={onClose} className="py-1 hover:text-gold">
                Necklaces & Chokers
              </Link>
              <Link to="/collections?category=earrings" onClick={onClose} className="py-1 hover:text-gold">
                Chandbalis & Drops
              </Link>
              <Link to="/collections?category=rings" onClick={onClose} className="py-1 hover:text-gold">
                Imperial Rings
              </Link>
              <Link to="/collections?category=bracelets" onClick={onClose} className="py-1 hover:text-gold">
                Heritage Kadas
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Drawer Actions */}
        <div className="pt-6 border-t border-gold/15 space-y-4">
          <div className="flex items-center justify-around py-2 bg-emerald-900/40 rounded border border-gold/10">
            <Link
              to="/search"
              onClick={onClose}
              className="flex flex-col items-center text-xs text-ivory/80 hover:text-gold"
            >
              <Search className="w-4 h-4 mb-1 text-gold" />
              <span>Search</span>
            </Link>
            <Link
              to="/wishlist"
              onClick={onClose}
              className="flex flex-col items-center text-xs text-ivory/80 hover:text-gold"
            >
              <Heart className="w-4 h-4 mb-1 text-gold" />
              <span>Wishlist</span>
            </Link>
            <Link
              to="/cart"
              onClick={onClose}
              className="flex flex-col items-center text-xs text-ivory/80 hover:text-gold"
            >
              <ShoppingBag className="w-4 h-4 mb-1 text-gold" />
              <span>Bag</span>
            </Link>
            <Link
              to="/account"
              onClick={onClose}
              className="flex flex-col items-center text-xs text-ivory/80 hover:text-gold"
            >
              <User className="w-4 h-4 mb-1 text-gold" />
              <span>Account</span>
            </Link>
          </div>

          {onReplayIntro && (
            <button
              onClick={() => {
                onClose();
                onReplayIntro();
              }}
              className="w-full py-2.5 text-center text-xs uppercase tracking-luxury text-gold/80 hover:text-gold flex items-center justify-center space-x-2 border border-gold/20"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Replay Intro Experience</span>
            </button>
          )}

          <div className="text-center text-[10px] text-ivory/50 uppercase tracking-widest">
            Devshree Jewellers · Bespoke Heirlooms
          </div>
        </div>

      </div>
    </div>
  );
}
