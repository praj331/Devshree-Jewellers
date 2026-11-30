import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Check } from 'lucide-react';

const CURRENT_YEAR = 2026;

/**
 * Luxury Editorial Footer for Devshree Jewellers
 */
export default function Footer({ onReplayIntro }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-emerald-950 text-ivory border-t border-gold/20 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Atelier Invitation */}
        <div className="pb-16 border-b border-gold/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-editorial text-gold font-medium block mb-2">
              The Devshree Private Circle
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-ivory font-light mb-3">
              Receive private salon invites and new heirloom unveilings.
            </h2>
            <p className="text-xs sm:text-sm text-ivory/70 max-w-xl font-light">
              Be the first to view our limited ceremonial suites, private high-jewellery showcases, and stories from the royal ateliers of Rajasthan.
            </p>
          </div>

          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="p-4 bg-emerald-900/50 border border-gold/40 flex items-center space-x-3 text-gold">
                <Check className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-xs font-sans tracking-wide">
                  Thank you for joining our private circle. An invitation awaits in your correspondence.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="bg-emerald-900/60 border border-gold/30 px-4 py-3 text-xs text-ivory placeholder-ivory/40 focus:outline-none focus:border-gold flex-grow rounded-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gold hover:bg-gold-secondary text-emerald-950 font-sans text-xs uppercase tracking-luxury font-semibold transition-colors rounded-none"
                >
                  Subscribe
                </button>
              </form>
            )}
            <p className="text-[10px] text-ivory/40 mt-2">
              We respect your privacy. No spam. You may withdraw consent at any time.
            </p>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="font-serif text-2xl text-ivory tracking-luxury uppercase">
                Devshree
              </span>
              <span className="block text-[9px] uppercase tracking-editorial text-gold">
                Jewellers · Royal Heritage
              </span>
            </Link>
            <p className="text-xs text-ivory/70 max-w-sm leading-relaxed mb-6 font-light">
              Crafting contemporary royal heirlooms rooted in generational Indian heritage, unhurried handcraft, and certified purity.
            </p>
            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-luxury text-gold hover:text-gold-light border border-gold/30 px-3 py-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Replay Intro Experience</span>
              </button>
            )}
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-luxury text-gold mb-4 font-semibold">
              Collections
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/70">
              <li>
                <Link to="/collections?category=necklaces" className="hover:text-gold transition-colors">
                  Necklaces & Chokers
                </Link>
              </li>
              <li>
                <Link to="/collections?category=earrings" className="hover:text-gold transition-colors">
                  Chandbalis & Jhumkas
                </Link>
              </li>
              <li>
                <Link to="/collections?category=rings" className="hover:text-gold transition-colors">
                  Imperial Rings
                </Link>
              </li>
              <li>
                <Link to="/collections?category=bracelets" className="hover:text-gold transition-colors">
                  Handcrafted Kadas
                </Link>
              </li>
              <li>
                <Link to="/bridal" className="hover:text-gold transition-colors">
                  Bridal Trousseau
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore & Stories */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-luxury text-gold mb-4 font-semibold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/70">
              <li>
                <Link to="/explore#heritage" className="hover:text-gold transition-colors">
                  The Royal Heritage
                </Link>
              </li>
              <li>
                <Link to="/explore#craftsmanship" className="hover:text-gold transition-colors">
                  Jadau & Kundan Craft
                </Link>
              </li>
              <li>
                <Link to="/explore#finder" className="hover:text-gold transition-colors">
                  Jewellery Finder
                </Link>
              </li>
              <li>
                <Link to="/explore#gifting" className="hover:text-gold transition-colors">
                  Bespoke Royal Gifting
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care & Atelier */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-luxury text-gold mb-4 font-semibold">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/70">
              <li>
                <Link to="/explore#viewing" className="hover:text-gold transition-colors">
                  Private Salon Viewing
                </Link>
              </li>
              <li>
                <Link to="/explore#care" className="hover:text-gold transition-colors">
                  Jewellery Care Guide
                </Link>
              </li>
              <li>
                <Link to="/explore#shipping" className="hover:text-gold transition-colors">
                  Insured White-Glove Shipping
                </Link>
              </li>
              <li>
                <Link to="/explore#contact" className="hover:text-gold transition-colors">
                  Concierge Inquiries
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Declarations */}
        <div className="pt-8 mt-4 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between text-[11px] text-ivory/50">
          <p>© {CURRENT_YEAR} Devshree Jewellers. All rights reserved. Indian Heritage × Modern Luxury.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span>Sample Portfolio Edition</span>
            <span>Handcrafted with Devotion</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
