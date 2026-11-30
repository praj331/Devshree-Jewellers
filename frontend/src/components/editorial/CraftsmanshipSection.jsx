import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CRAFTSMANSHIP_PILLARS } from '../../data/mockData';

/**
 * Section F — Generational Craftsmanship
 * Homepage section (retaining the 3 confirmed pillars).
 * Upgraded from text-only boxes to visually captivating editorial cards
 * featuring artisan workshop photography, detailed captions, and discovery links.
 */
export default function CraftsmanshipSection() {
  return (
    <section
      id="craftsmanship"
      className="py-20 md:py-32 bg-ivory text-brown border-t border-sand-dark/60"
      aria-label="Artisanal Craftsmanship Heritage"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 sm:mb-16 pb-6 border-b border-sand-dark">
          <div>
            <div className="flex items-center space-x-2 text-[11px] uppercase tracking-editorial text-gold-muted mb-2 font-medium">
              <span>Section V</span>
              <span className="w-4 h-[1px] bg-gold" />
              <span>Living Tradition</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-emerald font-normal">
              Generational Craftsmanship
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-xs sm:text-sm text-brown-muted max-w-md font-light leading-relaxed">
            In our Rajasthan workshops, time slows down. Machines are secondary to the patient hand, the calibrated breath, and the discerning eye of the hereditary kaarigar.
          </p>
        </div>

        {/* 3 Enriched Craftsmanship Cards with Visuals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CRAFTSMANSHIP_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="group bg-sand-light border border-sand-dark/70 rounded-sm overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-gold/50 transition-all duration-300"
            >
              {/* Pillar Image */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-sand">
                <img
                  src={pillar.image}
                  alt={`${pillar.title} craftsmanship`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-transparent to-transparent opacity-60" />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-emerald-950/85 backdrop-blur-sm text-gold border border-gold/30 font-serif text-xs font-semibold">
                  Pillar {pillar.number}
                </span>
              </div>

              {/* Pillar Content */}
              <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between bg-ivory-light">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-emerald font-normal mb-3 group-hover:text-gold-dark transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-brown-muted leading-relaxed font-light mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-sand-dark/50">
                  <p className="text-[11px] text-brown font-medium italic mb-3">
                    "{pillar.detail}"
                  </p>
                  <Link
                    to="/explore"
                    className="inline-flex items-center space-x-1.5 text-[11px] uppercase tracking-luxury text-emerald hover:text-gold-dark font-semibold transition-colors"
                  >
                    <span>Discover the Craft</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Ethical Standards Note */}
        <div className="mt-12 p-4 bg-sand/60 border border-gold/25 text-center max-w-3xl mx-auto">
          <p className="text-[11px] text-brown-muted font-light">
            Every creation is fashioned from hallmarked 22kt and 18kt gold, accompanied by authentic gemstone provenance records.
          </p>
        </div>

      </div>
    </section>
  );
}
