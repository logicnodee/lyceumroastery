'use client';

import { useCart } from '../context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, isLoaded } = useCart();

  if (!isLoaded) {
    return <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center' }}>Loading cart...</div>;
  }

  return (
    <div className="fade-in container" style={{ padding: '6rem 2rem', minHeight: '60vh' }}>
      <h1 className="section-title">Your Cart</h1>
      
      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', color: '#b3b0aa' }}>Your cart is empty.</p>
          <Link href="/shop" className="btn">Browse Shop</Link>
        </div>
      ) : (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div>
            <div className="cart-header">
              <div>Product</div>
              <div style={{ textAlign: 'center' }}>Quantity</div>
              <div style={{ textAlign: 'right' }}>Price</div>
              <div></div>
            </div>
            
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-product">
                  <Image src={item.img} alt={item.name} width={60} height={60} style={{ borderRadius: '4px', objectFit: 'cover' }} />
                  <span style={{ fontWeight: '500' }}>{item.name}</span>
                </div>
                
                <div className="cart-item-quantity">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                
                <div className="cart-item-price">
                  Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                </div>
                
                <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>
                  &times;
                </button>
              </div>
            ))}
          </div>
          
          <div style={{ background: 'var(--surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border)', marginTop: '3rem' }}>
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', color: 'var(--primary)' }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ color: '#b3b0aa' }}>Subtotal</span>
              <span>Rp {getCartTotal().toLocaleString('id-ID')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '1.25rem', marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', color: 'white' }}>
              <span>Total</span>
              <span>Rp {getCartTotal().toLocaleString('id-ID')}</span>
            </div>
            <Link href="/checkout" className="btn" style={{ width: '100%', marginTop: '2rem', textAlign: 'center' }}>
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
