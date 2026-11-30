import React, { useState } from 'react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';

export default function AccountPage() {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="min-h-screen bg-ivory text-brown flex flex-col pt-28">
      <Navbar />

      <main className="flex-grow max-w-md mx-auto px-4 py-12 w-full">
        <div className="bg-sand-light border border-sand-dark p-8 rounded-sm shadow-lg">
          <div className="text-center mb-8">
            <span className="text-[10px] uppercase tracking-editorial text-gold-muted font-medium block mb-1">
              The Devshree Salon
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl text-emerald font-normal">
              {isRegister ? 'Join the Private Circle' : 'Client Sign In'}
            </h1>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            {isRegister && (
              <div>
                <label className="text-xs uppercase tracking-luxury text-brown-muted block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your full name"
                  required
                  className="w-full bg-ivory border border-sand-dark px-3 py-2.5 text-xs text-brown focus:outline-none focus:border-gold"
                />
              </div>
            )}

            <div>
              <label className="text-xs uppercase tracking-luxury text-brown-muted block mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@domain.com"
                required
                className="w-full bg-ivory border border-sand-dark px-3 py-2.5 text-xs text-brown focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-luxury text-brown-muted block mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                required
                className="w-full bg-ivory border border-sand-dark px-3 py-2.5 text-xs text-brown focus:outline-none focus:border-gold"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald hover:bg-emerald-700 text-ivory text-xs uppercase tracking-luxury font-semibold transition-colors mt-2"
            >
              {isRegister ? 'Create Heirloom Account' : 'Sign In to Account'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-sand-dark/60 text-center">
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-xs text-gold-muted hover:text-emerald font-medium underline underline-offset-4"
            >
              {isRegister
                ? 'Already registered? Sign in here'
                : 'First visit? Register for private access'}
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
