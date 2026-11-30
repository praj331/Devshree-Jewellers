import React, { useState } from 'react';
import { Heart, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SIGNATURE_PIECES } from '../../data/mockData';
import ProductDetailModal from '../common/ProductDetailModal';

/**
 * Section D — The Devshree Selection (Curated Jewellery Showcase)
 * Elegant ivory background, consistent aspect-ratio cards,
 * genuine jewellery product photography, interactive wishlist and specification modal.
 */
export default function SignatureShowcase() {
  const [wishlist, setWishlist] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);

  const toggleWishlist = (id, e) => {
    e.stopPropagation();
    setWishlist((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="devshree-selection"
      className="py-20 md:py-32 bg-ivory text-brown border-t border-sand-dark/50"
      aria-label="The Devshree Selection"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-editorial text-gold-muted mb-2 font-medium">
            <span>Curated Showcase</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-emerald font-normal mb-3">
            The Devshree Selection
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-brown-muted max-w-xl mx-auto mb-3">
            Pieces chosen to become part of your story.
          </p>
          <p className="text-xs sm:text-sm text-brown-muted font-light leading-relaxed max-w-2xl mx-auto">
            From imperial choker necklaces to filigree kadas, each piece is handcrafted in pure gold and set with natural heritage gemstones.
          </p>
        </div>

        {/* Product Grid - 4 Columns on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {SIGNATURE_PIECES.map((piece) => {
            const isSaved = !!wishlist[piece.id];
            return (
              <article
                key={piece.id}
                onClick={() => setSelectedProduct(piece)}
                className="group relative bg-ivory-surface border border-sand-dark/60 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-gold/50 cursor-pointer"
              >
                {/* Image Showcase with Hover Secondary Reveal */}
                <div className="relative w-full aspect-[4/5] bg-sand overflow-hidden">
                  <img
                    src={piece.image}
                    alt={piece.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  {piece.hoverImage && (
                    <img
                      src={piece.hoverImage}
                      alt={`${piece.name} editorial detail`}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out scale-105"
                      loading="lazy"
                    />
                  )}

                  {/* Top Tag & Wishlist Button */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                    <span className="bg-emerald-950/85 backdrop-blur-sm text-gold border border-gold/30 text-[9px] uppercase tracking-luxury px-2 py-0.5 font-medium">
                      {piece.tag}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => toggleWishlist(piece.id, e)}
                      className="p-1.5 rounded-full bg-ivory/80 backdrop-blur-sm hover:bg-ivory text-emerald hover:text-burgundy transition-colors focus:outline-none focus:ring-1 focus:ring-gold"
                      aria-label={isSaved ? `Remove ${piece.name} from wishlist` : `Add ${piece.name} to wishlist`}
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isSaved ? 'fill-burgundy text-burgundy' : 'text-emerald'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Hover Quick Action Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-emerald-950/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center space-x-1.5 text-[11px] uppercase tracking-luxury text-gold font-medium">
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Specifications</span>
                    </span>
                  </div>
                </div>

                {/* Card Content with Uniform Distribution */}
                <div className="p-5 flex flex-col flex-grow justify-between bg-ivory">
                  <div>
                    <span className="text-[10px] uppercase tracking-luxury text-gold-muted block mb-1">
                      {piece.collection} · {piece.category}
                    </span>
                    <h3 className="font-serif text-lg text-emerald font-normal group-hover:text-gold-dark transition-colors mb-2 leading-snug">
                      {piece.name}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-sand-dark/40 flex items-center justify-between mt-3">
                    <div>
                      <span className="text-sm font-sans font-semibold text-brown">
                        {piece.formattedPrice}
                      </span>
                      <span className="text-[9px] text-brown-muted block">Curated Piece</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProduct(piece);
                      }}
                      className="text-xs uppercase tracking-luxury text-emerald hover:text-gold-dark font-medium underline underline-offset-4"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All Collection CTA */}
        <div className="mt-12 sm:mt-14 text-center">
          <Link
            to="/collections"
            className="inline-flex items-center space-x-3 px-8 py-3.5 border border-emerald text-emerald hover:bg-emerald hover:text-ivory transition-all duration-300 text-xs uppercase tracking-luxury font-medium"
          >
            <span>Explore The Full Selection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
