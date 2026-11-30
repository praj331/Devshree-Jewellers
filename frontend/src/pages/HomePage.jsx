import React, { useState } from 'react';
import Navbar from '../components/navigation/Navbar';
import JewelleryBoxIntro from '../components/intro/JewelleryBoxIntro';
import EmeraldHero from '../components/hero/EmeraldHero';
import CollectionCuration from '../components/collection/CollectionCuration';
import HeritageEditorial from '../components/editorial/HeritageEditorial';
import SignatureShowcase from '../components/collection/SignatureShowcase';
import BridalChapter from '../components/editorial/BridalChapter';
import CraftsmanshipSection from '../components/editorial/CraftsmanshipSection';
import JewelleryFinderIntro from '../components/editorial/JewelleryFinderIntro';
import RoyalGifting from '../components/editorial/RoyalGifting';
import Footer from '../components/navigation/Footer';

/**
 * HomePage — Devshree Jewellers
 * Orchestrates the cinematic intro transition, the image-led emerald hero,
 * and the complete luxury editorial scrolling experience.
 */
export default function HomePage() {
  const [showIntro, setShowIntro] = useState(() => {
    // Check if returning visitor has already seen the intro in this session
    try {
      const hasSeen = sessionStorage.getItem('devshree_intro_seen');
      return !hasSeen;
    } catch {
      return true;
    }
  });

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowIntro(true);
  };

  return (
    <div className="min-h-screen bg-ivory text-brown flex flex-col">
      {/* Cinematic Jewellery Box Intro Experience */}
      {showIntro && (
        <JewelleryBoxIntro onComplete={handleIntroComplete} />
      )}

      {/* Main Brand Navbar */}
      <Navbar onReplayIntro={handleReplayIntro} />

      {/* Main Editorial Content Flow */}
      <main id="main-content" className="flex-grow">
        {/* Section A: Emerald Hero (Using exact main_page_image) */}
        <EmeraldHero />

        {/* Section B: Shop by Collection */}
        <CollectionCuration />

        {/* Section C: Heritage Editorial Storytelling */}
        <HeritageEditorial />

        {/* Section D: Signature Jewellery Masterpieces */}
        <SignatureShowcase />

        {/* Section E: The Royal Bridal Chapter */}
        <BridalChapter />

        {/* Section F: Generational Craftsmanship */}
        <CraftsmanshipSection />

        {/* Section G: Rule-Based Jewellery Finder */}
        <JewelleryFinderIntro />

        {/* Section H: The Art of Royal Gifting */}
        <RoyalGifting />
      </main>

      {/* Section I: Luxury Editorial Footer */}
      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  );
}
