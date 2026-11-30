import React, { useEffect, useRef } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

/**
 * Emerald Homepage Hero
 * Strictly preserves the original green-saree hero image asset (/images/hero/main_page_image.png).
 * Refined layout: expansive framing, balanced typography, symmetrical buttons, and seamless gradient transitions.
 */
export default function EmeraldHero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imageWrapperRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.fromTo(
      imageWrapperRef.current,
      { opacity: 0, scale: 1.02 },
      { opacity: 1, scale: 1, duration: 1.4 }
    ).fromTo(
      textRef.current?.children || [],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
      '-=0.8'
    );
  }, []);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById('collection-curation');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen bg-emerald-950 text-ivory flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 pb-8"
      style={{ backgroundColor: '#0B1E19' }}
      aria-label="Devshree Jewellers Hero Showcase"
    >
      {/* Ambient Lighting & Royal Emerald Atmospheric Radiance */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[550px] bg-emerald-700/25 rounded-full blur-[140px]" />
        <div className="absolute bottom-16 right-12 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[120px]" />
      </div>

      {/* Main Editorial Hero Showcase */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center flex-grow justify-center">
        
        {/* Preserved Green-Saree Model Hero Visual Container */}
        <div
          ref={imageWrapperRef}
          className="relative w-full max-w-4xl mx-auto rounded-sm overflow-hidden flex justify-center items-center"
        >
          {/* Subtle Outer Champagne Glow & Delicate Frame Accent */}
          <div className="absolute -inset-[1px] rounded-sm bg-gradient-to-b from-gold/30 via-transparent to-emerald-900/40 pointer-events-none z-10" />

          {/* Hero Image Container */}
          <div className="relative w-full aspect-[4/5] sm:aspect-[16/11] md:aspect-[16/10] max-h-[62vh] sm:max-h-[68vh] overflow-hidden bg-emerald-900/40 shadow-2xl">
            <img
              src="/images/hero/main_page_image.png"
              alt="Devshree Jewellers royal editorial showcase model wearing handcrafted polki and emerald royal jewellery in green attire"
              className="w-full h-full object-cover object-top sm:object-center transition-transform duration-1000 ease-out"
              loading="eager"
              fetchpriority="high"
            />

            {/* Seamless Vignette - Preserves complete clarity of jewellery & model */}
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/20 to-transparent opacity-85 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-emerald-950 via-emerald-950/70 to-transparent pointer-events-none" />
          </div>

          {/* Haute Joaillerie Badge in periphery */}
          <div className="absolute top-4 right-4 hidden sm:flex items-center space-x-1.5 px-3 py-1 bg-emerald-950/80 backdrop-blur-sm border border-gold/30 rounded-full pointer-events-none text-gold z-20">
            <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse-subtle" />
            <span className="text-[10px] uppercase tracking-luxury font-medium text-gold-light">Haute Joaillerie</span>
          </div>
        </div>

        {/* Centered Editorial Brand Copy */}
        <div
          ref={textRef}
          className="relative -mt-16 sm:-mt-20 md:-mt-24 z-20 text-center max-w-3xl mx-auto px-4 flex flex-col items-center"
        >
          {/* Eyebrow Label */}
          <div className="inline-flex items-center space-x-3 mb-3">
            <span className="w-6 sm:w-10 h-[1px] bg-gold/60" />
            <span className="text-[11px] sm:text-xs uppercase tracking-editorial text-gold font-medium">
              Devshree · The Royal Edit
            </span>
            <span className="w-6 sm:w-10 h-[1px] bg-gold/60" />
          </div>

          {/* Preserved Signature Headline */}
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory font-light tracking-tight leading-[1.1] mb-3 text-balance">
            Where Heritage Becomes an <span className="italic font-normal text-gold-light">Heirloom.</span>
          </h1>

          {/* Refined Supporting Copy */}
          <p className="font-sans text-xs sm:text-sm md:text-base text-ivory/85 max-w-xl font-light tracking-wide leading-relaxed mb-8">
            Rooted in India's royal traditions, crafted by master artisans, and made to become part of your family's legacy.
          </p>

          {/* Symmetrical Action Buttons (Identical height, centered, horizontal on desktop) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link
              to="/collections"
              className="w-full sm:w-auto min-w-[210px] h-12 px-7 bg-gold hover:bg-gold-secondary text-emerald-950 font-sans text-xs uppercase tracking-luxury font-semibold rounded-none transition-all duration-300 shadow-gold-subtle hover:shadow-gold-glow flex items-center justify-center text-center"
            >
              Discover the Collection
            </Link>

            <Link
              to="/bridal"
              className="w-full sm:w-auto min-w-[210px] h-12 px-7 bg-transparent hover:bg-gold/10 border border-gold/70 hover:border-gold text-gold hover:text-ivory font-sans text-xs uppercase tracking-luxury font-medium rounded-none transition-all duration-300 flex items-center justify-center text-center"
            >
              The Bridal Chapter
            </Link>
          </div>
        </div>
      </div>

      {/* Balanced Scroll Indicator */}
      <div className="relative z-20 flex justify-center mt-6">
        <button
          onClick={scrollToNextSection}
          className="flex flex-col items-center space-y-1.5 text-gold/70 hover:text-gold transition-colors duration-300 group focus:outline-none"
          aria-label="Scroll to explore collections"
        >
          <span className="text-[10px] uppercase tracking-editorial font-medium">Scroll to Explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-gold group-hover:translate-y-1 transition-transform duration-300 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
