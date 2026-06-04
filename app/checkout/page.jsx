'use client';
import { useState, Suspense, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';

function CheckoutForm() {
  const router = useRouter();
  const { cartItems, getCartTotal, clearCart, isLoaded } = useCart();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    deliveryMethod: 'pickup', // pickup or ojek
    proofOfPayment: null
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  // Redirect to cart if empty
  useEffect(() => {
    if (isLoaded && cartItems.length === 0 && !success) {
      router.push('/cart');
    }
  }, [isLoaded, cartItems, success, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate order submission
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      clearCart();
    }, 1500);
  };

  if (!isLoaded || (cartItems.length === 0 && !success)) {
    return <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>Loading...</div>;
  }

  if (success) {
    return (
      <div className="container fade-in" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--success)' }}>Thank You for Your Order!</h2>
        <p style={{ marginTop: '1rem', fontSize: '1.125rem', color: '#b3b0aa' }}>Your proof of payment has been uploaded and your order is being processed.</p>
        {formData.deliveryMethod === 'ojek' && (
          <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: 'rgba(212, 163, 115, 0.1)', border: '1px solid var(--primary)', borderRadius: '8px', maxWidth: '600px', margin: '2rem auto' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Ojek Online Pickup Required</h3>
            <p style={{ color: 'var(--foreground)' }}>
              Silakan pesan Ojek Online (GrabExpress/GoSend) ke alamat toko kami setelah admin kami mengonfirmasi pembayaran Anda via WhatsApp.
            </p>
          </div>
        )}
        <button className="btn" style={{ marginTop: '2rem' }} onClick={() => router.push('/shop')}>
          Continue Shopping
        </button>
      </div>
    );
  }

  const total = getCartTotal();

  const OrderSummaryBox = ({ className, style }) => (
    <div className={className} style={{ background: 'var(--surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border)', ...style }}>
      <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', color: 'var(--primary)' }}>
        Order Summary
      </h3>
      
      <div style={{ marginBottom: '2rem' }}>
        {cartItems.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.875rem' }}>
            <span>{item.quantity}x {item.name}</span>
            <span>Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '1.25rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', color: 'white' }}>
        <span>Total</span>
        <span>Rp {total.toLocaleString('id-ID')}</span>
      </div>
      
      <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px' }}>
        <h4 style={{ marginBottom: '1rem', color: 'white' }}>Payment Information</h4>
        <p style={{ fontSize: '0.875rem', marginBottom: '1rem', color: '#b3b0aa' }}>Please transfer <strong>Rp {total.toLocaleString('id-ID')}</strong> to:</p>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', backgroundColor: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: '0.5rem' }}>
          <div style={{ minWidth: '150px' }}>
            <span style={{ fontSize: '0.75rem', color: '#b3b0aa', display: 'block', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.25rem' }}>Bank BCA</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)', letterSpacing: '2px', wordBreak: 'break-all' }}>1234567890</span>
          </div>
          <button 
            type="button"
            onClick={() => {
              navigator.clipboard.writeText('1234567890');
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            style={{ 
              background: copied ? '#4caf50' : 'var(--primary)', 
              color: copied ? '#ffffff' : 'var(--background)', 
              border: 'none', 
              padding: '0.5rem 1rem', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              fontSize: '0.75rem', 
              fontWeight: 'bold', 
              letterSpacing: '1px',
              transition: 'all 0.2s ease',
              boxShadow: copied ? '0 0 10px rgba(76, 175, 80, 0.3)' : '0 4px 12px rgba(212, 163, 115, 0.2)',
              flexShrink: 0
            }}
          >
            {copied ? 'COPIED!' : 'COPY'}
          </button>
        </div>
        <p style={{ fontSize: '0.875rem', color: '#b3b0aa' }}>a.n Lyceum Roastery</p>
      </div>
    </div>
  );

  return (
    <div className="fade-in container" style={{ padding: '6rem 2rem', maxWidth: '1000px' }}>
      <h1 className="section-title">Checkout</h1>
      
      <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap', flexDirection: 'row-reverse' }}>
        
        {/* Order Summary Sidebar (Desktop Only) */}
        <div className="desktop-only" style={{ flex: '1 1 350px' }}>
          <OrderSummaryBox style={{ position: 'sticky', top: '120px' }} />
        </div>

        {/* Checkout Form */}
        <div style={{ flex: '2 1 400px' }}>
          <form onSubmit={handleSubmit}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Billing Details</h3>
            
            <label>Full Name</label>
            <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            
            <label>Email Address</label>
            <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            
            <label>Phone Number (WhatsApp)</label>
            <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            
            {/* Order Summary Injected on Mobile */}
            <OrderSummaryBox className="mobile-only" style={{ margin: '3rem 0' }} />

            <h3 style={{ marginTop: '3rem', marginBottom: '1.5rem', color: 'var(--primary)' }} className="desktop-only">Delivery Method</h3>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }} className="mobile-only">Delivery Method</h3>

            <select 
              value={formData.deliveryMethod} 
              onChange={e => setFormData({...formData, deliveryMethod: e.target.value})}
              style={{ marginBottom: '1rem' }}
            >
              <option value="pickup">Ambil di Tempat (Pickup)</option>
              <option value="ojek">Ojek Online (Pesan Sendiri)</option>
            </select>

            {formData.deliveryMethod === 'ojek' && (
              <div style={{ marginBottom: '2rem', padding: '1rem', borderLeft: '4px solid var(--primary)', backgroundColor: 'var(--surface)' }}>
                <p style={{ fontSize: '0.875rem', color: '#b3b0aa' }}>
                  <strong>Catatan:</strong> Anda bertanggung jawab untuk memesan layanan Ojek Online (seperti GoSend atau GrabExpress) dari lokasi Anda ke toko kami. Detail lokasi dan jam operasional akan dikirimkan via WhatsApp setelah pembayaran diverifikasi.
                </p>
              </div>
            )}

            {formData.deliveryMethod === 'ojek' && (
              <>
                <label>Shipping Address (Untuk konfirmasi area pengiriman)</label>
                <textarea rows="3" required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}></textarea>
              </>
            )}
            
            <h3 style={{ marginTop: '3rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>Payment Confirmation</h3>
            <label>Upload Proof of Payment (Bukti Transfer)</label>
            <input 
              type="file" 
              accept="image/*" 
              required 
              style={{ padding: '0.5rem', border: 'none', backgroundColor: 'var(--surface)' }}
              onChange={e => setFormData({...formData, proofOfPayment: e.target.files[0]})}
            />

            <button type="submit" className="btn w-full" disabled={loading} style={{ marginTop: '2rem', fontSize: '1rem', padding: '1rem' }}>
              {loading ? 'Processing...' : `Confirm Order - Rp ${total.toLocaleString('id-ID')}`}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default function Checkout() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>Loading...</div>}>
      <CheckoutForm />
    </Suspense>
  );
}
