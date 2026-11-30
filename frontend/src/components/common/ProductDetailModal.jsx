import React, { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';

/**
 * Product Detail Modal for Sample Catalogue Pieces
 * Accessible, clear demo disclaimers, verified mock specs.
 */
export default function ProductDetailModal({ product, onClose }) {
  const [addedToBag, setAddedToBag] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} details`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-emerald-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-3xl bg-ivory text-brown border border-gold/40 shadow-2xl rounded-sm overflow-hidden z-10 max-h-[90vh] flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 text-emerald hover:text-gold z-20 focus:outline-none focus:ring-1 focus:ring-gold"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Visual */}
        <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-sand overflow-hidden relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 bg-emerald-950/85 backdrop-blur-sm text-gold border border-gold/30 text-[10px] uppercase tracking-luxury px-2 py-0.5 font-medium">
            {product.tag}
          </div>
        </div>

        {/* Product Details & Specifications */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <span className="text-[10px] uppercase tracking-editorial text-gold-muted font-medium block mb-1">
              {product.collection} · {product.category}
            </span>
            <h3 className="font-serif text-2xl text-emerald font-normal mb-3 leading-snug">
              {product.name}
            </h3>
            
            <div className="flex items-baseline space-x-2 mb-4">
              <span className="text-xl font-sans font-semibold text-brown">
                {product.formattedPrice}
              </span>
              <span className="text-[10px] text-brown-muted uppercase tracking-wider">
                (Sample Price / Demo)
              </span>
            </div>

            <p className="text-xs text-brown-muted font-light leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Verified Specifications */}
            <div className="border-t border-sand-dark/60 pt-4 mb-6">
              <h4 className="text-[11px] uppercase tracking-luxury text-emerald font-semibold mb-3">
                Craftsmanship Specifications
              </h4>
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-sand-dark/30">
                  <dt className="text-brown-muted">Metal Purity</dt>
                  <dd className="font-medium text-brown">{product.specifications?.metal}</dd>
                </div>
                <div className="flex justify-between py-1 border-b border-sand-dark/30">
                  <dt className="text-brown-muted">Gemstones</dt>
                  <dd className="font-medium text-brown">{product.specifications?.stones}</dd>
                </div>
                <div className="flex justify-between py-1 border-b border-sand-dark/30">
                  <dt className="text-brown-muted">Craft Heritage</dt>
                  <dd className="font-medium text-brown">{product.specifications?.craft}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Action Row */}
          <div>
            {addedToBag ? (
              <div className="py-3 px-4 bg-emerald text-gold flex items-center justify-center space-x-2 text-xs uppercase tracking-luxury font-medium">
                <Check className="w-4 h-4" />
                <span>Added to Sample Bag</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAddedToBag(true)}
                className="w-full py-3.5 bg-emerald hover:bg-emerald-700 text-ivory font-sans text-xs uppercase tracking-luxury font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <span>Add to Shopping Bag (Phase 1 Demo)</span>
              </button>
            )}

            <p className="text-[10px] text-brown-muted text-center mt-3">
              Full transaction & cart synchronization will activate in subsequent catalog milestone.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
