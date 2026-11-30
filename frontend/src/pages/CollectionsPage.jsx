import React, { useState } from 'react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';
import { SIGNATURE_PIECES } from '../data/mockData';
import ProductDetailModal from '../components/common/ProductDetailModal';

export default function CollectionsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { id: 'all', label: 'All Heirlooms' },
    { id: 'necklaces', label: 'Necklaces & Chokers' },
    { id: 'earrings', label: 'Earrings & Jhumkas' },
    { id: 'rings', label: 'Imperial Rings' },
    { id: 'bracelets', label: 'Bangles & Kadas' },
  ];

  const filteredPieces = activeCategory === 'all'
    ? SIGNATURE_PIECES
    : SIGNATURE_PIECES.filter((p) => p.category.toLowerCase().includes(activeCategory.slice(0, 4)));

  return (
    <div className="min-h-screen bg-ivory text-brown flex flex-col pt-24">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Page Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-editorial text-gold-muted font-medium block mb-2">
            Devshree Jewellery Catalogue
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-emerald font-normal mb-4">
            Heirloom Collections
          </h1>
          <p className="text-xs sm:text-sm text-brown-muted font-light leading-relaxed">
            Explore handcrafted suites inspired by centuries of royal Indian court adornment.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12 border-b border-sand-dark pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs uppercase tracking-luxury transition-all rounded-none ${
                activeCategory === cat.id
                  ? 'bg-emerald text-ivory font-semibold'
                  : 'bg-sand-light text-brown hover:bg-sand border border-sand-dark'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredPieces.map((piece) => (
            <div
              key={piece.id}
              onClick={() => setSelectedProduct(piece)}
              className="group bg-ivory-surface border border-sand-dark/60 rounded-sm overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-gold/50 cursor-pointer transition-all"
            >
              <div className="relative aspect-[4/5] bg-sand overflow-hidden">
                <img
                  src={piece.image}
                  alt={piece.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-emerald-950/85 backdrop-blur-sm text-gold border border-gold/30 text-[9px] uppercase tracking-luxury px-2 py-0.5">
                  {piece.tag}
                </span>
              </div>
              <div className="p-5">
                <span className="text-[10px] uppercase tracking-luxury text-gold-muted block mb-1">
                  {piece.category}
                </span>
                <h3 className="font-serif text-lg text-emerald font-normal mb-2 leading-snug">
                  {piece.name}
                </h3>
                <span className="text-sm font-sans font-semibold text-brown block">
                  {piece.formattedPrice}
                </span>
              </div>
            </div>
          ))}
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
