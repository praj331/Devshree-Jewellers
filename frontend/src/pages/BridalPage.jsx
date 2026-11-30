import React from 'react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';
import BridalChapter from '../components/editorial/BridalChapter';

export default function BridalPage() {
  return (
    <div className="min-h-screen bg-ivory text-brown flex flex-col pt-20">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-burgundy text-ivory py-20 px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <span className="text-xs uppercase tracking-editorial text-gold font-medium block mb-3">
              The Royal Edit · Bridal Trousseau
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-light mb-6">
              Heirlooms for the Royal Bride
            </h1>
            <p className="text-sm sm:text-base text-ivory/80 font-light max-w-2xl mx-auto leading-relaxed">
              Every bridal suite is tailored to your ceremonial palette, handcrafted in Jaipur by hereditary jewel smiths over hundreds of unhurried hours.
            </p>
          </div>
        </div>

        {/* Bridal Editorial Chapter */}
        <BridalChapter />

        {/* Private Salon Booking Information */}
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h2 className="font-serif text-3xl text-emerald mb-4 font-normal">
            Bespoke Bridal Salon Consultations
          </h2>
          <p className="text-xs sm:text-sm text-brown-muted max-w-xl mx-auto leading-relaxed mb-8">
            Experience our ceremonial suites in person with a dedicated master gemologist. We welcome private appointments in our Jaipur salon or via high-definition digital viewing.
          </p>
          <div className="inline-block p-6 bg-sand-light border border-gold/30 rounded-sm text-xs text-brown">
            <p className="font-semibold text-emerald uppercase tracking-luxury mb-1">
              Concierge Service
            </p>
            <p className="text-brown-muted">
              Bridal consultation desk bookings open for upcoming wedding season.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
