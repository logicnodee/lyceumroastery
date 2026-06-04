'use client';
import { useState, useEffect } from 'react';

export default function AdminOrders() {
  const initialOrders = [
    { id: 'ord-001', customer: 'John Doe', phone: '081234567890', address: 'Jl. Merdeka No. 1, Jakarta', total: 170000, status: 'PENDING', date: '2026-06-04', proofText: '', proofImage: '' },
    { id: 'ord-002', customer: 'Jane Smith', phone: '081987654321', address: 'Jl. Sudirman No. 45, Bandung', total: 95000, status: 'PAID', date: '2026-06-03', proofText: '', proofImage: '' },
    { id: 'ord-003', customer: 'Budi Santoso', phone: '085612349876', address: 'Jl. Gatot Subroto No. 99, Surabaya', total: 255000, status: 'SHIPPED', date: '2026-06-02', proofText: 'Resi: JNT1234567890', proofImage: '' },
  ];

  const [orders, setOrders] = useState(initialOrders);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [proofText, setProofText] = useState('');
  const [proofImage, setProofImage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Image Preview Modal State
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const savedOrders = localStorage.getItem('lyceum_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error("Failed to parse orders", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('lyceum_orders', JSON.stringify(orders));
    }
  }, [orders, isLoaded]);

  const openStatusModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setProofText(order.proofText || order.proof || ''); // backward compatibility for 'proof'
    setProofImage(order.proofImage || '');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedOrder(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateStatus = (e) => {
    e.preventDefault();
    
    // Validation: Proof IMAGE is mandatory if status is SHIPPED or COMPLETED
    if ((newStatus === 'SHIPPED' || newStatus === 'COMPLETED') && !proofImage) {
      setErrorMsg(`Upload bukti pengiriman berupa GAMBAR sangat diwajibkan untuk status: ${newStatus}`);
      return;
    }

    setOrders(prev => prev.map(order => 
      order.id === selectedOrder.id 
        ? { ...order, status: newStatus, proofText, proofImage } 
        : order
    ));

    handleCloseModal();
  };

  if (!isLoaded) return <div style={{ padding: '2rem' }}>Loading...</div>;

  const filteredOrders = orders.filter(order => {
    const query = searchQuery.toLowerCase();
    return (
      order.id.toLowerCase().includes(query) ||
      order.customer.toLowerCase().includes(query) ||
      order.phone.toLowerCase().includes(query)
    );
  });

  return (
    <div>
      <h1 style={{ fontFamily: 'Playfair Display', fontSize: '2rem', marginBottom: '2rem', color: 'var(--foreground)' }}>Order Management</h1>
      
      {/* SEARCH BAR */}
      <div style={{ marginBottom: '2rem' }}>
        <input 
          type="text" 
          placeholder="Search by Order ID, Customer Name, or Phone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: '100%', maxWidth: '400px', padding: '0.75rem 1rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px', outline: 'none' }}
        />
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1100px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', color: '#b3b0aa' }}>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Order ID</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Customer</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Phone</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Address</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Date</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Total</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Status & Proof</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ padding: '2rem', textAlign: 'center', color: '#b3b0aa' }}>No orders found matching "{searchQuery}"</td>
              </tr>
            ) : (
              filteredOrders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid var(--border)', color: 'var(--foreground)' }}>
                <td style={{ padding: '1rem' }}>{order.id}</td>
                <td style={{ padding: '1rem', fontWeight: '500' }}>{order.customer}</td>
                <td style={{ padding: '1rem', color: '#b3b0aa' }}>{order.phone}</td>
                <td style={{ padding: '1rem', color: '#b3b0aa', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{order.address}</td>
                <td style={{ padding: '1rem', color: '#b3b0aa' }}>{order.date}</td>
                <td style={{ padding: '1rem', fontWeight: '500' }}>Rp {order.total.toLocaleString('id-ID')}</td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      backgroundColor: order.status === 'PAID' || order.status === 'SHIPPED' || order.status === 'COMPLETED' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(245, 124, 0, 0.1)',
                      color: order.status === 'PAID' || order.status === 'SHIPPED' || order.status === 'COMPLETED' ? '#4caf50' : '#ff9800',
                      border: order.status === 'PAID' || order.status === 'SHIPPED' || order.status === 'COMPLETED' ? '1px solid rgba(76, 175, 80, 0.3)' : '1px solid rgba(245, 124, 0, 0.3)',
                      borderRadius: '999px',
                      fontSize: '0.75rem',
                      fontWeight: '600'
                    }}>
                      {order.status}
                    </span>
                    
                    {order.proofImage && (
                      <div 
                        onClick={() => setPreviewImage(order.proofImage)}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', backgroundColor: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                      >
                        <img src={order.proofImage} alt="Proof" style={{ width: '24px', height: '24px', objectFit: 'cover', borderRadius: '2px' }} />
                        <span style={{ fontSize: '0.7rem', color: 'var(--primary)' }}>View Image Proof</span>
                      </div>
                    )}

                    {(order.proofText || order.proof) && (
                      <span style={{ fontSize: '0.75rem', color: '#b3b0aa', borderLeft: '2px solid var(--primary)', paddingLeft: '0.5rem' }}>
                        {order.proofText || order.proof}
                      </span>
                    )}
                  </div>
                </td>
                <td style={{ padding: '1rem' }}>
                  <button 
                    onClick={() => openStatusModal(order)}
                    style={{ color: 'var(--primary)', textDecoration: 'none', backgroundColor: 'transparent', border: '1px solid var(--primary)', borderRadius: '4px', padding: '0.4rem 0.8rem', cursor: 'pointer', fontSize: '0.875rem' }}
                  >
                    Update Status
                  </button>
                </td>
              </tr>
            )))}
          </tbody>
        </table>
      </div>

      {/* UPDATE STATUS MODAL */}
      {isModalOpen && selectedOrder && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 9999,
          display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '1rem'
        }}>
          <div style={{ 
            backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '8px', 
            width: '100%', maxWidth: '500px', border: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--foreground)', margin: 0 }}>
                Update Order: {selectedOrder.id}
              </h2>
              <button onClick={handleCloseModal} style={{ background: 'none', border: 'none', color: '#b3b0aa', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
            </div>

            {errorMsg && (
              <div style={{ backgroundColor: 'rgba(255, 107, 107, 0.1)', border: '1px solid #ff6b6b', color: '#ff6b6b', padding: '1rem', borderRadius: '4px', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleUpdateStatus} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#b3b0aa', fontSize: '0.875rem' }}>Select New Status</label>
                <select 
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px', outline: 'none' }}
                >
                  <option value="PENDING" style={{ color: '#000' }}>PENDING</option>
                  <option value="PAID" style={{ color: '#000' }}>PAID (Processing)</option>
                  <option value="SHIPPED" style={{ color: '#000' }}>SHIPPED</option>
                  <option value="COMPLETED" style={{ color: '#000' }}>COMPLETED</option>
                </select>
              </div>
              
              {/* Show proof inputs if status is SHIPPED or COMPLETED, or if proof already exists */}
              {(newStatus === 'SHIPPED' || newStatus === 'COMPLETED' || proofImage || proofText) && (
                <div style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#b3b0aa', fontSize: '0.875rem' }}>
                      Proof of Shipment (Image) {(newStatus === 'SHIPPED' || newStatus === 'COMPLETED') && <span style={{ color: '#ff6b6b' }}>* (Required)</span>}
                    </label>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{ width: '100%', padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px', marginBottom: '0.5rem' }}
                    />
                    {proofImage && (
                      <div style={{ position: 'relative', width: 'fit-content' }}>
                        <img src={proofImage} alt="Proof Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border)' }} />
                        <button 
                          type="button"
                          onClick={() => setProofImage('')}
                          style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#ff6b6b', color: 'white', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >&times;</button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#b3b0aa', fontSize: '0.875rem' }}>
                      Additional Notes (Optional)
                    </label>
                    <textarea 
                      rows="2"
                      placeholder="e.g. Resi JNT: JX1234567890"
                      value={proofText}
                      onChange={(e) => setProofText(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px', resize: 'vertical' }}
                    ></textarea>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button 
                  type="button" 
                  onClick={handleCloseModal}
                  style={{ padding: '0.75rem 1.5rem', backgroundColor: 'transparent', color: '#b3b0aa', border: '1px solid var(--border)', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--primary)', color: 'var(--background)', border: 'none', borderRadius: '4px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Save Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FULLSCREEN IMAGE PREVIEW */}
      {previewImage && (
        <div 
          onClick={() => setPreviewImage(null)}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem', cursor: 'pointer' }}
        >
          <img src={previewImage} alt="Full Proof" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '8px' }} />
          <span style={{ position: 'absolute', top: '2rem', right: '2rem', color: 'white', fontSize: '2rem', cursor: 'pointer' }}>&times;</span>
        </div>
      )}

    </div>
  );
}
