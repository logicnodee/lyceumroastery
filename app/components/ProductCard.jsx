'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import AddToCartButton from './AddToCartButton';

export default function ProductCard({ product }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Fallback to legacy 'img' if 'images' array doesn't exist
  const productImages = product.images && product.images.length > 0 ? product.images : [product.img];

  useEffect(() => {
    setMounted(true);
  }, []);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  // Reset index when modal opens
  useEffect(() => {
    if (isModalOpen) setCurrentImageIndex(0);
  }, [isModalOpen]);

  return (
    <>
      {/* Product Card on the Grid */}
      <div className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ cursor: 'pointer' }} onClick={() => setIsModalOpen(true)}>
          <Image src={productImages[0]} alt={product.name} className="product-img" width={400} height={300} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '4px' }} />
          <h3 className="product-title" style={{ marginTop: '1rem' }}>{product.name}</h3>
          <p className="product-price">Rp {product.price.toLocaleString('id-ID')}</p>
          <p style={{ fontSize: '0.875rem', color: '#b3b0aa', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: '1.6' }}>
            {product.description}
          </p>
        </div>
        <div style={{ marginTop: 'auto' }}>
          <button className="btn btn-outline" style={{ width: '100%' }} onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}>
            View Details
          </button>
        </div>
      </div>

      {/* Product Modal Popup */}
      {mounted && isModalOpen && createPortal(
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content fade-in" onClick={e => e.stopPropagation()} style={{ overflow: 'hidden' }}>
            <div style={{ flex: '1 1 50%', position: 'relative' }}>
              <Image src={productImages[currentImageIndex]} alt={product.name} width={600} height={600} style={{ width: '100%', height: '100%', minHeight: '400px', objectFit: 'cover', borderTopLeftRadius: '8px', borderBottomLeftRadius: '8px' }} />
              
              {/* Carousel Controls */}
              {productImages.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px', fontSize: '1.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    &#8249;
                  </button>
                  <button 
                    onClick={nextImage}
                    style={{ position: 'absolute', top: '50%', right: '1rem', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px', fontSize: '1.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    &#8250;
                  </button>
                  
                  {/* Indicators */}
                  <div style={{ position: 'absolute', bottom: '1rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.5rem' }}>
                    {productImages.map((_, idx) => (
                      <div key={idx} style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: idx === currentImageIndex ? 'var(--primary)' : 'rgba(255,255,255,0.5)' }} />
                    ))}
                  </div>
                </>
              )}
            </div>
            
            <div className="modal-text-container" style={{ flex: '1 1 50%', display: 'flex', flexDirection: 'column', overflowY: 'auto', minHeight: 0 }}>
              <button onClick={() => setIsModalOpen(false)} style={{ position: 'absolute', top: '1rem', right: '1.5rem', background: 'none', border: 'none', fontSize: '2rem', color: '#b3b0aa', cursor: 'pointer', zIndex: 10 }}>
                &times;
              </button>
              
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem', fontFamily: 'Playfair Display', paddingRight: '2rem' }}>{product.name}</h2>
              <p style={{ color: 'var(--primary)', fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Rp {product.price.toLocaleString('id-ID')}</p>
              
              <div style={{ marginBottom: '1rem', color: '#b3b0aa', lineHeight: '1.6', fontSize: '0.9rem' }}>
                <p>{product.description}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '1rem 0' }}>
                <div>
                  <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)', marginBottom: '0.25rem' }}>Roast Level</h4>
                  <p style={{ fontWeight: '500', fontSize: '0.875rem' }}>{product.roastLevel}</p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)', marginBottom: '0.25rem' }}>Tasting Notes</h4>
                  <p style={{ fontWeight: '500', fontSize: '0.875rem' }}>{product.tastingNotes}</p>
                </div>
              </div>
              
              <div style={{ marginTop: 'auto', paddingBottom: '6rem' }}>
                <AddToCartButton product={product} />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
