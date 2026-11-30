import React, { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';
import { SIGNATURE_PIECES } from '../data/mockData';
import ProductDetailModal from '../components/common/ProductDetailModal';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const results = SIGNATURE_PIECES.filter(
    (piece) =>
      piece.name.toLowerCase().includes(query.toLowerCase()) ||
      piece.category.toLowerCase().includes(query.toLowerCase()) ||
      piece.collection.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-ivory text-brown flex flex-col pt-28">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 w-full py-8">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl text-emerald font-normal mb-2">
            Search Collections
          </h1>
          <p className="text-xs text-brown-muted font-light">
            Search our curated heirlooms by stone, silhouette, or ceremonial occasion.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-12">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by necklace, emerald, earrings, ring, polki..."
            className="w-full bg-sand-light border border-sand-dark py-4 pl-12 pr-4 text-sm text-brown placeholder-brown-muted focus:outline-none focus:border-gold"
            autoFocus
          />
        </div>

        {/* Results */}
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-luxury text-brown-muted font-medium">
            {results.length} Heirlooms Found {query && `for "${query}"`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {results.map((piece) => (
              <div
                key={piece.id}
                onClick={() => setSelectedProduct(piece)}
                className="p-4 bg-ivory-surface border border-sand-dark/60 rounded-sm flex items-center space-x-4 cursor-pointer hover:border-gold transition-colors"
              >
                <img
                  src={piece.image}
                  alt={piece.name}
                  className="w-16 h-20 object-cover rounded-sm bg-sand"
                />
                <div>
                  <span className="text-[9px] uppercase tracking-luxury text-gold-muted block">
                    {piece.collection}
                  </span>
                  <h3 className="font-serif text-base text-emerald font-normal">
                    {piece.name}
                  </h3>
                  <span className="text-xs font-semibold text-brown mt-1 block">
                    {piece.formattedPrice}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      <Footer />
    </div>
  );
}
