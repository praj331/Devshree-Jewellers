import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-ivory text-brown flex flex-col pt-28">
      <Navbar />

      <main className="flex-grow max-w-lg mx-auto px-4 py-20 text-center flex flex-col items-center justify-center">
        <span className="font-serif text-7xl text-gold font-light block mb-4">404</span>
        <h1 className="font-serif text-3xl text-emerald font-normal mb-3">
          Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-brown-muted leading-relaxed mb-8">
          The heirloom or salon room you are searching for is unavailable or has been relocated in our archives.
        </p>

        <Link
          to="/"
          className="px-8 py-3.5 bg-emerald text-ivory text-xs uppercase tracking-luxury font-medium hover:bg-emerald-700 transition-colors"
        >
          Return to Devshree Home
        </Link>
      </main>

      <Footer />
    </div>
  );
}
