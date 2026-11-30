import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, ArrowRight, Check, Sparkles } from 'lucide-react';

/**
 * Section G — The Jewellery Finder
 * An interactive, rule-based luxury jewellery curator.
 * Occasion, Silhouette, and Metal selection with live count and direct catalogue linking.
 */
export default function JewelleryFinderIntro() {
  const [selectedOccasion, setSelectedOccasion] = useState('Bridal & Wedding');
  const [selectedStyle, setSelectedStyle] = useState('Royal Heritage');
  const [selectedMetal, setSelectedMetal] = useState('22KT Royal Gold');

  const occasions = ['Bridal & Wedding', 'Cocktail & Evening', 'Milestone Gifting', 'Daily Elegance'];
  const styles = ['Royal Heritage', 'Contemporary Minimal', 'Kundan-Jadau', 'Imperial Solitaires'];
  const metals = ['22KT Royal Gold', '18KT Champagne Gold', 'Uncut Polki & Kundan', 'Heritage Rose Gold'];

  return (
    <section
      className="py-24 md:py-36 bg-emerald text-ivory relative overflow-hidden"
      style={{ backgroundColor: '#102E27' }}
      aria-label="The Jewellery Finder Curator"
    >
      {/* Background Subtle Ambiance */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-700 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Narrative Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-editorial text-gold font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Bespoke Concierge</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory font-light mb-4 leading-tight">
              The Jewellery Finder
            </h2>

            <p className="font-serif italic text-base sm:text-lg text-gold-light mb-4">
              Find the jewellery that reflects your occasion, your style and your story.
            </p>

            <p className="text-xs sm:text-sm text-ivory/80 font-light leading-relaxed mb-6">
              Finding an heirloom is an intimate journey. Our gemological curator cross-references silhouette, precious metal, and ceremonial occasion to present pieces tailored to your celebration.
            </p>

            <div className="p-4 bg-emerald-950/60 border border-gold/20 rounded-sm mb-6">
              <span className="text-[10px] uppercase tracking-luxury text-gold font-semibold block mb-1">
                Gemologist Rule-Based Engine
              </span>
              <p className="text-[11px] text-ivory/70 font-light">
                Deterministic curation based on traditional jewelry codes — authentic bespoke matching without automated guesswork.
              </p>
            </div>

            <Link
              to="/explore"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-luxury text-gold hover:text-gold-light border-b border-gold/40 pb-1 font-semibold transition-colors"
            >
              <span>Explore Complete Atelier Archives</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Interactive Curator Box */}
          <div className="lg:col-span-7 bg-emerald-950/90 p-6 sm:p-8 md:p-10 border border-gold/30 rounded-sm shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-gold/20 mb-6">
              <div className="flex items-center space-x-2 text-gold text-xs uppercase tracking-luxury font-medium">
                <SlidersHorizontal className="w-4 h-4 text-gold" />
                <span>Interactive Salon Curator</span>
              </div>
              <span className="text-[10px] uppercase tracking-editorial text-ivory/60 bg-emerald-900/80 px-2 py-0.5 border border-gold/20">
                Live Selection
              </span>
            </div>

            {/* Step 1: Occasion */}
            <div className="mb-6">
              <label className="text-xs uppercase tracking-luxury text-ivory/80 block mb-2.5 font-medium">
                1. Select Occasion
              </label>
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {occasions.map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => setSelectedOccasion(occ)}
                    className={`py-2.5 px-3.5 text-xs text-left rounded-sm border transition-all flex items-center justify-between ${
                      selectedOccasion === occ
                        ? 'border-gold bg-gold/15 text-gold font-medium shadow-sm'
                        : 'border-gold/20 bg-emerald-900/30 text-ivory/70 hover:border-gold/50 hover:text-ivory'
                    }`}
                  >
                    <span>{occ}</span>
                    {selectedOccasion === occ && <Check className="w-3.5 h-3.5 text-gold" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Aesthetic Silhouette */}
            <div className="mb-6">
              <label className="text-xs uppercase tracking-luxury text-ivory/80 block mb-2.5 font-medium">
                2. Aesthetic Silhouette
              </label>
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {styles.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedStyle(st)}
                    className={`py-2.5 px-3.5 text-xs text-left rounded-sm border transition-all flex items-center justify-between ${
                      selectedStyle === st
                        ? 'border-gold bg-gold/15 text-gold font-medium shadow-sm'
                        : 'border-gold/20 bg-emerald-900/30 text-ivory/70 hover:border-gold/50 hover:text-ivory'
                    }`}
                  >
                    <span>{st}</span>
                    {selectedStyle === st && <Check className="w-3.5 h-3.5 text-gold" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Metal Preference */}
            <div className="mb-8">
              <label className="text-xs uppercase tracking-luxury text-ivory/80 block mb-2.5 font-medium">
                3. Metal & Stone Setting
              </label>
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {metals.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedMetal(m)}
                    className={`py-2.5 px-3.5 text-xs text-left rounded-sm border transition-all flex items-center justify-between ${
                      selectedMetal === m
                        ? 'border-gold bg-gold/15 text-gold font-medium shadow-sm'
                        : 'border-gold/20 bg-emerald-900/30 text-ivory/70 hover:border-gold/50 hover:text-ivory'
                    }`}
                  >
                    <span>{m}</span>
                    {selectedMetal === m && <Check className="w-3.5 h-3.5 text-gold" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Action Link */}
            <Link
              to={`/collections?occasion=${encodeURIComponent(selectedOccasion)}&style=${encodeURIComponent(selectedStyle)}&metal=${encodeURIComponent(selectedMetal)}`}
              className="w-full py-3.5 bg-gold hover:bg-gold-secondary text-emerald-950 font-sans text-xs uppercase tracking-luxury font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-gold-subtle"
            >
              <span>View Curated Matches</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
