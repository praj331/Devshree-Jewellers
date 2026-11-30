import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import gsap from 'gsap';

/**
 * Cinematic Jewellery Box Intro
 * Warm Ivory background, centered emerald & gold jewellery box,
 * interactive opening with golden line signature transition and ring reveal.
 */
export default function JewelleryBoxIntro({ onComplete }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);

  const containerRef = useRef(null);
  const boxRef = useRef(null);
  const lidRef = useRef(null);
  const ringRef = useRef(null);
  const goldLineRef = useRef(null);
  const particlesRef = useRef(null);

  // Check reduced motion
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleSkip = useCallback(() => {
    try {
      sessionStorage.setItem('devshree_intro_seen', 'true');
    } catch {
      // ignore
    }

    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
        onComplete
      });
    } else {
      onComplete();
    }
  }, [onComplete]);

  const handleOpenBox = useCallback(() => {
    if (isAnimating || isOpen) return;
    setIsAnimating(true);
    setShowPrompt(false);
    setIsOpen(true);

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem('devshree_intro_seen', 'true');
        } catch {
          // ignore storage error
        }
        onComplete();
      }
    });

    // 1. Lid tilts and opens back
    tl.to(lidRef.current, {
      rotateX: -115,
      transformOrigin: 'top center',
      duration: 1.4,
      ease: 'power3.inOut'
    })
    // 2. Golden glimmers appear from within
    .to(particlesRef.current, {
      opacity: 1,
      scale: 1.15,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.6')
    // 3. Ring emerges gracefully
    .to(ringRef.current, {
      y: -65,
      opacity: 1,
      scale: 1.15,
      duration: 1.2,
      ease: 'power2.out'
    }, '-=0.5')
    // 4. Horizontal golden line expands across the entire viewport
    .to(goldLineRef.current, {
      scaleX: 1,
      opacity: 1,
      duration: 1.0,
      ease: 'power3.inOut'
    }, '-=0.4')
    // 5. Expand beam vertically and fade entire container to reveal emerald hero
    .to(goldLineRef.current, {
      scaleY: 6,
      opacity: 0.8,
      duration: 0.6,
      ease: 'power1.in'
    })
    .to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut'
    }, '-=0.2');
  }, [isAnimating, isOpen, prefersReducedMotion, onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = setTimeout(() => {
        handleSkip();
      }, 500);
      return () => clearTimeout(timer);
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleSkip();
      } else if ((e.key === 'Enter' || e.key === ' ') && !isOpen && !isAnimating) {
        e.preventDefault();
        handleOpenBox();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isAnimating, prefersReducedMotion, handleSkip, handleOpenBox]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory text-brown select-none overflow-hidden"
      style={{ backgroundColor: '#F5F0E7' }}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Devshree Jewellers"
    >
      {/* Top Header / Brand Crest & Skip Button */}
      <header className="absolute top-0 left-0 right-0 p-6 md:p-8 flex items-center justify-between z-20">
        <div className="flex items-center space-x-3">
          <div className="w-7 h-7 rounded-full border border-gold flex items-center justify-center">
            <span className="font-serif text-gold text-xs font-semibold">D</span>
          </div>
          <span className="font-serif tracking-luxury text-sm md:text-base uppercase text-emerald font-semibold">
            Devshree Jewellers
          </span>
        </div>

        <button
          onClick={handleSkip}
          className="group flex items-center space-x-2 text-xs uppercase tracking-luxury px-3 py-1.5 rounded-full border border-gold/40 hover:border-emerald hover:text-emerald transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold"
          aria-label="Skip introduction"
        >
          <span>Skip Intro</span>
          <span className="text-[10px] text-brown-muted hidden sm:inline">[ESC]</span>
        </button>
      </header>

      {/* Atmospheric Background Ambient Rings */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
        <div className="w-[450px] h-[450px] md:w-[650px] md:h-[650px] rounded-full border border-gold/30 animate-pulse-subtle" />
        <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full border border-gold/20" />
      </div>

      {/* Main Interactive Stage */}
      <main className="relative flex flex-col items-center justify-center z-10 w-full max-w-lg px-4">
        {/* Subtle Brand Tagline */}
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-[11px] md:text-xs uppercase tracking-editorial text-gold-muted mb-2 font-medium">
            Royal Indian Heritage × Modern Luxury
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl text-emerald font-normal tracking-wide">
            Where Heritage Becomes an Heirloom
          </h1>
        </div>

        {/* 3D Perspective Box Wrapper */}
        <div 
          className="relative perspective-[1000px] cursor-pointer group"
          onClick={handleOpenBox}
          tabIndex={0}
          role="button"
          aria-label={isOpen ? "Jewellery box opened" : "Click to open Devshree jewellery box"}
        >
          {/* Subtle Golden Glow behind the box */}
          <div className="absolute inset-0 -m-8 bg-gold/15 rounded-full blur-2xl group-hover:bg-gold/25 transition-all duration-700 pointer-events-none" />

          {/* Floating Ring Reveal (Hidden inside box initially, floats up on open) */}
          <div
            ref={ringRef}
            className="absolute left-1/2 -top-10 -translate-x-1/2 opacity-0 pointer-events-none z-30"
          >
            <div className="relative w-20 h-24 flex items-center justify-center filter drop-shadow-[0_10px_15px_rgba(217,199,162,0.4)]">
              {/* Solitaire Heirloom Ring SVG */}
              <svg viewBox="0 0 100 120" className="w-16 h-20">
                {/* Gold Band */}
                <ellipse cx="50" cy="78" rx="28" ry="16" fill="none" stroke="#D9C7A2" strokeWidth="4.5" />
                <ellipse cx="50" cy="78" rx="25" ry="14" fill="none" stroke="#B59F77" strokeWidth="1.5" />
                
                {/* Crown / Prongs */}
                <path d="M40 68 L42 50 L50 48 L58 50 L60 68" fill="none" stroke="#E8D6AA" strokeWidth="2.5" />
                
                {/* Emerald Cut Jewel */}
                <polygon points="50,38 64,48 64,62 50,72 36,62 36,48" fill="#153B32" stroke="#D9C7A2" strokeWidth="1.5" />
                <polygon points="50,42 60,49 60,59 50,66 40,59 40,49" fill="#1E5044" />
                
                {/* Diamond Facet Highlights */}
                <line x1="50" y1="38" x2="50" y2="72" stroke="#FFF6E0" strokeWidth="1" opacity="0.7" />
                <circle cx="50" cy="54" r="3" fill="#FFF6E0" opacity="0.9" />
              </svg>
            </div>
          </div>

          {/* Golden Glimmer Sparkles */}
          <div
            ref={particlesRef}
            className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 pointer-events-none opacity-0 flex justify-between z-20"
          >
            <Sparkles className="w-5 h-5 text-gold animate-bounce" style={{ animationDuration: '2s' }} />
            <Sparkles className="w-4 h-4 text-gold-secondary animate-pulse" style={{ animationDuration: '1.5s' }} />
            <Sparkles className="w-6 h-6 text-gold animate-bounce" style={{ animationDuration: '2.4s' }} />
          </div>

          {/* Jewellery Box Structure */}
          <div
            ref={boxRef}
            className="relative w-44 h-36 sm:w-52 sm:h-40 rounded-lg shadow-box-shadow transition-transform duration-500 group-hover:scale-[1.03]"
          >
            {/* Box Base (Deep Emerald Velvet & Gold Trim) */}
            <div className="absolute inset-0 rounded-lg bg-emerald border border-gold/40 shadow-inner flex flex-col justify-end p-2 overflow-hidden">
              {/* Velvet Cushion interior */}
              <div className="w-full h-1/2 rounded bg-emerald-950/80 border-t border-gold/20 shadow-inner flex items-center justify-center">
                <div className="w-16 h-3 rounded-full bg-emerald-900 border border-gold/20" />
              </div>

              {/* Exterior Gold Accent Lines */}
              <div className="absolute top-2 left-2 right-2 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
              <div className="absolute bottom-2 left-2 right-2 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
            </div>

            {/* Box Lid (Opens upward in 3D) */}
            <div
              ref={lidRef}
              className="absolute inset-x-0 top-0 h-24 rounded-t-lg bg-emerald border-2 border-gold/50 shadow-md origin-top flex flex-col items-center justify-center transition-all duration-300"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Gold Crest / Medallion on Lid */}
              <div className="w-10 h-10 rounded-full border border-gold/80 flex items-center justify-center bg-emerald-900/40">
                <span className="font-serif text-gold text-base font-semibold">D</span>
              </div>
              
              {/* Gold Filigree Corner Accents */}
              <div className="absolute top-1.5 left-2 text-[9px] text-gold/60 font-serif">✦</div>
              <div className="absolute top-1.5 right-2 text-[9px] text-gold/60 font-serif">✦</div>

              {/* Clasp */}
              <div className="absolute -bottom-1.5 w-6 h-3 bg-gradient-to-b from-gold via-gold-secondary to-gold-dark rounded-sm border border-gold shadow-sm flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald" />
              </div>
            </div>
          </div>
        </div>

        {/* Interaction Cue / Invitation Prompt */}
        <div
          className={`mt-10 flex flex-col items-center transition-all duration-700 ${
            showPrompt ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <div className="flex items-center space-x-2 text-xs uppercase tracking-luxury text-emerald/80 mb-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
            <span>A treasure awaits</span>
          </div>

          <p className="text-xs text-brown-muted font-sans tracking-wide">
            Click or tap the box to unlock the collection
          </p>
        </div>
      </main>

      {/* Expanding Signature Golden Line Transition Beam */}
      <div
        ref={goldLineRef}
        className="fixed top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 scale-x-0 pointer-events-none z-40 shadow-[0_0_20px_#D9C7A2]"
      />

      {/* Bottom Footer Note */}
      <footer className="absolute bottom-6 left-0 right-0 text-center text-[11px] text-brown-muted tracking-widest uppercase">
        Handcrafted in India · Bespoke Royal Heirlooms
      </footer>
    </div>
  );
}
