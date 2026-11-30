import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/**
 * Section C — Atelier Heritage Storytelling
 * Replaced previous casual model with an authentic Indian woman in regal traditional attire & gold heirloom jewellery.
 * Preserves the deep emerald visual surface, gold filigree accents, and historical Jaipur court narrative.
 */
export default function HeritageEditorial() {
  return (
    <section
      className="py-24 md:py-36 bg-emerald text-ivory relative overflow-hidden"
      style={{ backgroundColor: '#153B32' }}
      aria-label="The Atelier Heritage Story"
    >
      {/* Background Subtle Heritage Geometries */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-gold" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full border border-gold" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Authentic Indian Jewellery Editorial Photographic Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-sm overflow-hidden border border-gold/30 shadow-2xl bg-emerald-950">
              <img
                src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80"
                alt="Indian royal heirloom muse adorned in traditional silk attire and handcrafted 22kt gold Kundan jewellery"
                className="w-full aspect-[4/5] object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-transparent to-transparent pointer-events-none" />
              
              {/* Editorial Atelier Caption */}
              <div className="absolute bottom-5 left-5 right-5 p-4 bg-emerald-950/90 backdrop-blur-md border border-gold/25">
                <p className="font-serif italic text-gold text-sm sm:text-base leading-snug">
                  "Jewellery is not merely an ornament; it is the preserved memory of an empire."
                </p>
                <span className="block text-[10px] uppercase tracking-editorial text-ivory/60 mt-1.5">
                  The Devshree Atelier Archives · Jaipur, Rajasthan
                </span>
              </div>
            </div>

            {/* Decorative Gold Outer Offset Border */}
            <div className="hidden sm:block absolute -top-3.5 -left-3.5 w-full h-full border border-gold/30 rounded-sm -z-10 pointer-events-none" />
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-editorial text-gold mb-3 font-medium">
              <span>The Atelier Heritage</span>
              <span className="w-6 h-[1px] bg-gold" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory font-light leading-tight mb-6">
              Three centuries of royal court jewelry, reimagined for modern royalty.
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-ivory/80 font-light leading-relaxed mb-8">
              <p>
                In the historic lanes of Johari Bazaar and the royal courts of Rajasthan, jewellery was never designed for fleeting seasons. It was commissioned as sovereign art — crafted over generations with gold purer than sunlight and gems chosen by astrological alignment.
              </p>
              <p>
                At Devshree, our master kaarigars preserve this generational lineage. Every emerald drop is hand-strung, every bezel burnished without industrial shortcut, and every underside detailed with secret miniature enamelling known only to the wearer.
              </p>
            </div>

            {/* Heritage Fact Pillars */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gold/20 mb-8">
              <div>
                <span className="font-serif text-2xl sm:text-3xl text-gold font-normal block">
                  100%
                </span>
                <span className="text-[10px] uppercase tracking-luxury text-ivory/60 block mt-1">
                  Hand-Crafted
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl text-gold font-normal block">
                  180+
                </span>
                <span className="text-[10px] uppercase tracking-luxury text-ivory/60 block mt-1">
                  Hours Per Suite
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl text-gold font-normal block">
                  22KT
                </span>
                <span className="text-[10px] uppercase tracking-luxury text-ivory/60 block mt-1">
                  Heirloom Purity
                </span>
              </div>
            </div>

            <div>
              <Link
                to="/explore"
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-luxury text-gold hover:text-gold-light border-b border-gold/40 pb-1 font-semibold transition-colors"
                aria-label="Read the Devshree Atelier Chronicle"
              >
                <span>Read the Atelier Chronicle</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
