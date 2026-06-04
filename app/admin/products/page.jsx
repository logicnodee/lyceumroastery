'use client';
import { useState } from 'react';
import { useProducts } from '../../context/ProductContext';

export default function AdminProducts() {
  const { products, toggleFeatured, addProduct, updateProduct, deleteProduct, isLoaded } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [currentProduct, setCurrentProduct] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    roastLevel: '',
    tastingNotes: '',
    images: [] // Start empty
  });

  if (!isLoaded) return <div style={{ padding: '2rem' }}>Loading...</div>;

  const openAddModal = () => {
    setModalMode('add');
    setFormData({
      name: '',
      price: '',
      description: '',
      roastLevel: '',
      tastingNotes: '',
      images: [] // Empty for new products
    });
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setModalMode('edit');
    setCurrentProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      description: product.description,
      roastLevel: product.roastLevel || '',
      tastingNotes: product.tastingNotes || '',
      images: product.images && product.images.length > 0 ? product.images : (product.img ? [product.img] : [])
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentProduct(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.images.length === 0) {
      alert("Please upload at least one image.");
      return;
    }

    const submitData = {
      ...formData,
      price: parseInt(formData.price.replace(/\D/g, ''), 10) || 0,
      img: formData.images[0] // Set primary image
    };

    if (modalMode === 'add') {
      addProduct(submitData);
    } else if (modalMode === 'edit' && currentProduct) {
      updateProduct(currentProduct.id, submitData);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product? This cannot be undone.")) {
      deleteProduct(id);
    }
  };

  const fileToBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    
    const remainingSlots = 3 - formData.images.length;
    if (remainingSlots <= 0) {
      alert("You have reached the maximum of 3 images.");
      e.target.value = ''; // Reset input
      return;
    }
    
    const selectedFiles = files.slice(0, remainingSlots);
    
    try {
      const newBase64Images = await Promise.all(selectedFiles.map(fileToBase64));
      setFormData(prev => ({ ...prev, images: [...prev.images, ...newBase64Images] }));
    } catch (error) {
      console.error("Error reading files:", error);
      alert("Failed to upload one or more images.");
    }
    e.target.value = ''; // Reset input so you can select the same file again if needed
  };

  const removeImage = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Playfair Display', fontSize: '2rem', color: 'var(--foreground)', margin: 0 }}>Product Management</h1>
        <button 
          onClick={openAddModal}
          style={{ 
            backgroundColor: 'var(--primary)', 
            color: 'var(--background)', 
            padding: '0.75rem 1.5rem', 
            borderRadius: '4px', 
            border: 'none', 
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          + Add New Product
        </button>
      </div>
      
      <p style={{ fontSize: '0.875rem', color: '#b3b0aa', marginBottom: '1.5rem' }}>
        Select up to 2 products to be featured on the Home Page's "Our Premium Selection".
      </p>
      
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginBottom: '4rem', minWidth: '800px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', color: '#b3b0aa' }}>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Product Name</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Price</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Status on Home</th>
              <th style={{ padding: '1rem', fontWeight: '600' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} style={{ borderBottom: '1px solid var(--border)', color: 'var(--foreground)' }}>
                <td style={{ padding: '1rem', fontWeight: '500' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={product.images && product.images.length > 0 ? product.images[0] : (product.img || '/assets/produk1.jpg')} alt={product.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                    {product.name}
                  </div>
                </td>
                <td style={{ padding: '1rem' }}>Rp {product.price.toLocaleString('id-ID')}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    backgroundColor: product.isFeatured ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255,255,255,0.05)',
                    color: product.isFeatured ? '#4caf50' : '#b3b0aa',
                    border: product.isFeatured ? '1px solid rgba(76, 175, 80, 0.3)' : '1px solid var(--border)',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    display: 'inline-block'
                  }}>
                    {product.isFeatured ? 'Featured' : 'Hidden'}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button 
                      onClick={() => toggleFeatured(product.id)}
                      style={{ 
                        padding: '0.4rem 0.8rem', 
                        backgroundColor: product.isFeatured ? 'transparent' : 'var(--primary)', 
                        color: product.isFeatured ? '#ff6b6b' : 'var(--background)',
                        border: product.isFeatured ? '1px solid #ff6b6b' : '1px solid var(--primary)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}
                    >
                      {product.isFeatured ? 'Remove Feature' : 'Feature'}
                    </button>
                    <button 
                      onClick={() => openEditModal(product)}
                      style={{ 
                        padding: '0.4rem 0.8rem', 
                        backgroundColor: 'transparent', 
                        color: '#4caf50',
                        border: '1px solid #4caf50',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      style={{ 
                        padding: '0.4rem 0.8rem', 
                        backgroundColor: 'transparent', 
                        color: '#ff6b6b',
                        border: '1px solid #ff6b6b',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 9999,
          display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '1rem'
        }}>
          <div style={{ 
            backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '8px', 
            width: '100%', maxWidth: '600px', border: '1px solid var(--border)',
            maxHeight: '90vh', overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--foreground)', margin: 0 }}>
                {modalMode === 'add' ? 'Add New Product' : 'Edit Product'}
              </h2>
              <button onClick={handleCloseModal} style={{ background: 'none', border: 'none', color: '#b3b0aa', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#b3b0aa', fontSize: '0.875rem' }}>Product Name *</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px' }}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#b3b0aa', fontSize: '0.875rem' }}>Price (Rp) *</label>
                <input 
                  required
                  type="number" 
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#b3b0aa', fontSize: '0.875rem' }}>Description *</label>
                <textarea 
                  required
                  rows="4"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px', resize: 'vertical' }}
                ></textarea>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#b3b0aa', fontSize: '0.875rem' }}>Roast Level</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Medium-Dark"
                    value={formData.roastLevel}
                    onChange={(e) => setFormData({...formData, roastLevel: e.target.value})}
                    style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#b3b0aa', fontSize: '0.875rem' }}>Tasting Notes</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Chocolate, Caramel"
                    value={formData.tastingNotes}
                    onChange={(e) => setFormData({...formData, tastingNotes: e.target.value})}
                    style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#b3b0aa', fontSize: '0.875rem' }}>
                  Product Images (Max 3) <span style={{ color: '#ff9800', fontSize: '0.75rem', marginLeft: '0.5rem' }}>(Note: Image ratio must be 1:1 / Square)</span>
                </label>
                
                {formData.images.length < 3 && (
                  <input 
                    type="file" 
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    style={{ width: '100%', padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', borderRadius: '4px' }}
                  />
                )}
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                  {formData.images.map((img, idx) => (
                    <div key={idx} style={{ position: 'relative', width: '80px', height: '80px' }}>
                      <img src={img} alt={`Preview ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border)' }} />
                      <button 
                        type="button"
                        onClick={() => removeImage(idx)}
                        style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#ff6b6b', color: 'white', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
                      >&times;</button>
                      {idx === 0 && <span style={{ position: 'absolute', bottom: '-20px', left: 0, right: 0, textAlign: 'center', fontSize: '0.65rem', color: 'var(--primary)' }}>Primary</span>}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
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
                  {modalMode === 'add' ? 'Save Product' : 'Update Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
