import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BRIDAL_HIGHLIGHTS } from '../../data/mockData';

/**
 * Section E — The Royal Bridal Trousseau (Campaign Editorial)
 * Deep Burgundy surface (#5A2332) paired with a grand Indian bridal campaign visual,
 * occasion-based curation cards (Wedding Day, Sangeet & Cocktail, Mehendi & Haldi),
 * and a prominent call to action.
 */
export default function BridalChapter() {
  return (
    <section
      className="py-24 md:py-36 text-ivory relative overflow-hidden"
      style={{ backgroundColor: '#4A1D29' }}
      aria-label="The Royal Bridal Trousseau Campaign"
    >
      {/* Ambient Lighting & Royal Burgundy Radiance */}
      <div className="absolute inset-0 bg-gradient-to-b from-burgundy-dark/80 via-transparent to-burgundy-dark/95 pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Editorial Campaign Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Grand Indian Bridal Campaign Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-sm overflow-hidden border border-gold/30 shadow-2xl bg-burgundy-dark">
              <img
                src="https://images.unsplash.com/photo-1600685890506-593fdf55949b?auto=format&fit=crop&w=1200&q=80"
                alt="Royal Indian bride in ornate traditional red lehenga adorned with Kundan mathapatti, choker, and polki jewels"
                className="w-full aspect-[4/5] object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/90 via-transparent to-transparent pointer-events-none" />
              
              {/* Campaign Label Overlay */}
              <div className="absolute top-4 left-4 inline-flex items-center space-x-1.5 px-3 py-1 bg-burgundy-dark/80 backdrop-blur-sm border border-gold/30 text-gold text-[10px] uppercase tracking-luxury font-medium">
                <Sparkles className="w-3 h-3 text-gold" />
                <span>Haute Bridal Joaillerie</span>
              </div>

              {/* Bespoke Tailoring Tag */}
              <div className="absolute bottom-5 left-5 right-5 p-4 bg-burgundy-dark/90 backdrop-blur-md border border-gold/20">
                <p className="font-serif italic text-gold-light text-sm sm:text-base leading-snug">
                  "For the day that echoes across generations."
                </p>
                <span className="block text-[10px] uppercase tracking-editorial text-ivory/60 mt-1">
                  Bespoke Bridal Salon Consultations Available
                </span>
              </div>
            </div>

            {/* Decorative Offset Gold Frame */}
            <div className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full border border-gold/30 rounded-sm -z-10 pointer-events-none" />
          </div>

          {/* Right: Editorial Narrative & Occasion Highlights */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Section Eyebrow */}
              <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-editorial text-gold-secondary mb-3 font-medium">
                <span>The Ceremonial Edit</span>
                <span className="w-6 h-[1px] bg-gold" />
              </div>

              {/* Section Heading */}
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory font-light leading-tight mb-4">
                The Royal Bridal Trousseau
              </h2>

              {/* Concise Description */}
              <p className="text-xs sm:text-sm text-ivory/80 font-light leading-relaxed mb-8">
                For the day that echoes across generations. Discover regal jewellery curated for the rituals, celebrations and unforgettable moments of your wedding.
              </p>

              {/* 3 Curated Bridal Occasion Highlights */}
              <div className="space-y-4 mb-8">
                {BRIDAL_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 bg-burgundy-dark/50 border border-gold/25 rounded-sm hover:border-gold/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h3 className="font-serif text-lg sm:text-xl text-ivory font-normal">
                        {item.title}
                      </h3>
                      <span className="text-[9px] uppercase tracking-luxury text-gold px-2 py-0.5 border border-gold/20 bg-burgundy-dark/60">
                        {item.occasion}
                      </span>
                    </div>
                    <p className="text-xs text-ivory/70 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Campaign CTA */}
            <div>
              <Link
                to="/bridal"
                className="inline-flex items-center space-x-2 px-8 py-3.5 bg-gold hover:bg-gold-secondary text-emerald-950 font-sans text-xs uppercase tracking-luxury font-semibold transition-all duration-300 shadow-gold-subtle hover:shadow-gold-glow"
                aria-label="Explore the Bridal Collection"
              >
                <span>Explore The Bridal Collection</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
