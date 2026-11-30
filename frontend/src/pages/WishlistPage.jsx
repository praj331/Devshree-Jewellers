import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-ivory text-brown flex flex-col pt-28">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 py-16 text-center w-full">
        <div className="w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center mx-auto mb-6 text-gold">
          <Heart className="w-7 h-7" />
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl text-emerald font-normal mb-3">
          Your Curated Wishlist
        </h1>
        <p className="text-xs sm:text-sm text-brown-muted max-w-md mx-auto leading-relaxed mb-8">
          Save your favored ceremonial jewels and explore them across devices. Your curated pieces will appear here.
        </p>

        <Link
          to="/collections"
          className="inline-flex items-center space-x-2 px-8 py-3.5 bg-emerald text-ivory text-xs uppercase tracking-luxury font-medium hover:bg-emerald-700 transition-colors"
        >
          <span>Discover Heirlooms</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </main>

      <Footer />
    </div>
  );
}
