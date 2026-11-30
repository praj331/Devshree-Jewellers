import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, Feather } from 'lucide-react';

/**
 * Section H — Royal Gifting Experience
 * Warm ivory background, luxury jewellery presentation box visual,
 * artisan calligraphy & insured white-glove delivery details.
 */
export default function RoyalGifting() {
  return (
    <section
      className="py-20 md:py-32 bg-ivory text-brown border-t border-sand-dark/60"
      aria-label="The Art of Royal Gifting"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Authentic Luxury Jewellery Gift Presentation Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-sm overflow-hidden border border-sand-dark/80 shadow-2xl bg-sand">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80"
                alt="Devshree Jewellers royal presentation casket featuring heirloom jewellery and silk lining"
                className="w-full aspect-[4/3] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-5 left-5 right-5 bg-ivory/95 backdrop-blur-md p-4 border border-gold/40">
                <div className="flex items-center space-x-1.5 mb-1 text-gold-muted text-[10px] uppercase tracking-editorial font-semibold">
                  <Sparkles className="w-3 h-3 text-gold" />
                  <span>The Devshree Casket</span>
                </div>
                <p className="text-xs text-brown font-serif italic">
                  Deep emerald velvet casing, satin ribbon, hand-calligraphed parchment note, and royal wax seal stamp.
                </p>
              </div>
            </div>

            {/* Subtle Offset Frame Accent */}
            <div className="hidden sm:block absolute -top-3.5 -left-3.5 w-full h-full border border-gold/30 rounded-sm -z-10 pointer-events-none" />
          </div>

          {/* Gifting Narrative */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-editorial text-gold-muted font-medium mb-3">
              <span>Bespoke Presentation</span>
              <span className="w-6 h-[1px] bg-gold" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-emerald font-normal mb-4">
              The Art of Royal Gifting
            </h2>

            <p className="text-xs sm:text-sm text-brown-muted font-light leading-relaxed mb-6">
              A treasure deserves a presentation worthy of the milestone it marks. Every Devshree creation arrives nestled within our signature emerald velvet keepsake casket, sealed by hand and accompanied by an authenticated certificate of purity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-sand-light rounded-sm border border-sand-dark/60 flex items-start space-x-3.5">
                <Feather className="w-5 h-5 text-emerald flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-emerald uppercase tracking-luxury mb-1">
                    Artisan Calligraphy
                  </h4>
                  <p className="text-[11px] text-brown-muted leading-relaxed">
                    Personalized parchment note penned in traditional bespoke script.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-sand-light rounded-sm border border-sand-dark/60 flex items-start space-x-3.5">
                <ShieldCheck className="w-5 h-5 text-emerald flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-emerald uppercase tracking-luxury mb-1">
                    Insured White-Glove
                  </h4>
                  <p className="text-[11px] text-brown-muted leading-relaxed">
                    Discreet, tamper-proof, fully insured courier direct to your residence.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/explore"
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-emerald hover:bg-emerald-700 text-ivory font-sans text-xs uppercase tracking-luxury font-medium transition-colors shadow-sm"
            >
              <span>Explore Gifting Services</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
