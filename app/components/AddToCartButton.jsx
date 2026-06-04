'use client';

import { useCart } from '../context/CartContext';

export default function AddToCartButton({ product }) {
  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();
  
  const cartItem = cartItems.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleDecrease = () => {
    if (quantity === 1) {
      removeFromCart(product.id);
    } else {
      updateQuantity(product.id, quantity - 1);
    }
  };

  const handleIncrease = () => {
    updateQuantity(product.id, quantity + 1);
  };

  if (quantity > 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface)', border: '1px solid var(--primary)', borderRadius: '4px', padding: '0.25rem', width: '100%' }}>
        <button onClick={handleDecrease} style={{ background: 'transparent', color: 'var(--foreground)', border: 'none', width: '40px', height: '40px', fontSize: '1.25rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color='var(--primary)'} onMouseOut={e => e.currentTarget.style.color='var(--foreground)'}>-</button>
        <span style={{ fontWeight: '600', color: 'var(--primary)' }}>{quantity}</span>
        <button onClick={handleIncrease} style={{ background: 'transparent', color: 'var(--foreground)', border: 'none', width: '40px', height: '40px', fontSize: '1.25rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color='var(--primary)'} onMouseOut={e => e.currentTarget.style.color='var(--foreground)'}>+</button>
      </div>
    );
  }

  return (
    <button className="btn" onClick={() => addToCart(product)} style={{ width: '100%' }}>
      Add to Cart
    </button>
  );
}
