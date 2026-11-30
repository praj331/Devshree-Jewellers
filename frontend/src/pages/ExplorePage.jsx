import React from 'react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';
import HeritageEditorial from '../components/editorial/HeritageEditorial';
import CraftsmanshipSection from '../components/editorial/CraftsmanshipSection';
import JewelleryFinderIntro from '../components/editorial/JewelleryFinderIntro';
import RoyalGifting from '../components/editorial/RoyalGifting';

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-ivory text-brown flex flex-col pt-20">
      <Navbar />

      <main className="flex-grow">
        {/* Banner */}
        <div className="bg-emerald text-ivory py-16 px-4 text-center">
          <span className="text-xs uppercase tracking-editorial text-gold font-medium block mb-2">
            The World of Devshree
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-light">
            Artistry, Heritage & Living Craft
          </h1>
        </div>

        {/* Heritage Story */}
        <HeritageEditorial />

        {/* Craftsmanship Section */}
        <CraftsmanshipSection />

        {/* Jewellery Finder Section */}
        <JewelleryFinderIntro />

        {/* Royal Gifting Section */}
        <RoyalGifting />
      </main>

      <Footer />
    </div>
  );
}
