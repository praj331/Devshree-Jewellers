import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../../data/mockData';

/**
 * Section B — Shop by Collection (Heirloom Collections)
 * 5 distinct luxury collections:
 * Row 1 (Desktop): Necklaces, Earrings, Rings (3 cards)
 * Row 2 (Desktop): Bangles & Kadas, The Bridal Trousseau (2 centered cards)
 * Consistent card heights, aspect ratios, verified image assets, and subtle luxury tags.
 */
export default function CollectionCuration() {
  const rowOne = COLLECTIONS.slice(0, 3);
  const rowTwo = COLLECTIONS.slice(3);

  const renderCard = (col) => (
    <article
      key={col.id}
      className="group relative flex flex-col justify-between bg-sand-light rounded-sm overflow-hidden border border-sand-dark/60 transition-all duration-500 hover:shadow-2xl hover:border-gold/60 h-full"
    >
      {/* Image Container with Consistent 16:11 Aspect Ratio & Gentle Hover Zoom */}
      <div className="relative w-full aspect-[16/11] overflow-hidden bg-sand">
        <img
          src={col.image}
          alt={`${col.title} — ${col.subtitle}`}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-emerald-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        {/* Subtle, refined collection label */}
        <span className="absolute top-3.5 left-3.5 bg-emerald-950/85 backdrop-blur-sm text-gold border border-gold/30 text-[9px] uppercase tracking-luxury px-2.5 py-1 font-medium">
          {col.tag}
        </span>
      </div>

      {/* Card Editorial Details with Uniform Height Distribution */}
      <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between bg-ivory-light">
        <div>
          <span className="text-[10px] uppercase tracking-editorial text-gold-muted font-medium block mb-1">
            {col.subtitle}
          </span>
          <h3 className="font-serif text-2xl text-emerald font-normal mb-2.5 group-hover:text-gold-dark transition-colors">
            {col.title}
          </h3>
          <p className="text-xs text-brown-muted line-clamp-2 leading-relaxed mb-4 font-light">
            {col.description}
          </p>
        </div>

        <div className="pt-4 border-t border-sand-dark/40 flex items-center justify-between mt-auto">
          <span className="text-[11px] text-brown-muted font-medium">
            {col.itemCount}
          </span>
          <Link
            to={col.link}
            className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-luxury text-emerald font-semibold group-hover:text-gold-dark transition-colors"
            aria-label={`Explore ${col.title}`}
          >
            <span>Explore</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="collection-curation"
      className="py-20 md:py-32 bg-ivory text-brown overflow-hidden"
      aria-label="Shop by Heirloom Collection"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-sand-dark">
          <div>
            <div className="flex items-center space-x-2 text-[11px] uppercase tracking-editorial text-gold-muted mb-2 font-medium">
              <span>Section II</span>
              <span className="w-4 h-[1px] bg-gold" />
              <span>Curated Categories</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-emerald font-normal">
              Heirloom Collections
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-xs sm:text-sm text-brown-muted max-w-md font-light leading-relaxed">
            Each suite is conceived as an architectural dialogue between ancient temple craftsmanship and contemporary refinement.
          </p>
        </div>

        {/* First Row: 3 Columns on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {rowOne.map((col) => renderCard(col))}
        </div>

        {/* Second Row: 2 Balanced Centered Cards on Desktop */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto gap-6 sm:gap-8">
          {rowTwo.map((col) => renderCard(col))}
        </div>

      </div>
    </section>
  );
}
