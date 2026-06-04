'use client';

import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';

export default function CartLink() {
  const { getCartCount, isLoaded } = useCart();
  const count = getCartCount();
  const [bump, setBump] = useState(false);

  useEffect(() => {
    if (count > 0 && isLoaded) {
      setBump(true);
      const timer = setTimeout(() => setBump(false), 400);
      return () => clearTimeout(timer);
    }
  }, [count, isLoaded]);

  return (
    <Link href="/cart" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} className={bump ? 'cart-bump' : ''}>
      CART
      {isLoaded && count > 0 && (
        <span style={{ 
          backgroundColor: 'var(--primary)', 
          color: 'var(--background)', 
          borderRadius: '50%', 
          padding: '2px 8px', 
          fontSize: '0.75rem',
          fontWeight: 'bold'
        }}>
          {count}
        </span>
      )}
    </Link>
  );
}
