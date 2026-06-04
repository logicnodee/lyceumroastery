'use client';

import { useCart } from '../context/CartContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function FloatingCart() {
  const { cartItems, getCartTotal, getCartCount, isLoaded } = useCart();
  const pathname = usePathname();

  // Hide if cart is empty, or if we are already on the Cart/Checkout page
  if (!isLoaded || cartItems.length === 0) return null;
  if (pathname === '/cart') return null; 

  return (
    <div className="floating-cart fade-in">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '0.75rem', color: '#b3b0aa', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Total ({getCartCount()} Item)
          </span>
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}>
            Rp {getCartTotal().toLocaleString('id-ID')}
          </span>
        </div>
        <Link href="/cart" className="btn" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>View Details</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </Link>
      </div>
    </div>
  );
}
