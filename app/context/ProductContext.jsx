'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const initialProducts = [
    { 
      id: '1', 
      name: 'Lyceum Signature Blend', 
      price: 85000, 
      img: '/assets/produk1.jpg',
      description: 'Our house signature blend combines carefully selected beans to create a perfectly balanced cup. It delivers a rich, bold aroma with a smooth, lingering finish that characterizes the true essence of Lyceum Roastery.',
      roastLevel: 'Medium-Dark',
      tastingNotes: 'Dark Chocolate, Caramel, Roasted Almond',
      isFeatured: true
    },
    { 
      id: '2', 
      name: 'Single Origin Arabica', 
      price: 95000, 
      img: '/assets/produk2.jpg',
      description: 'Sourced directly from the highlands, this single origin Arabica presents a bright and complex flavor profile. Meticulously roasted to highlight its natural fruity sweetness and crisp acidity.',
      roastLevel: 'Medium-Light',
      tastingNotes: 'Citrus, Floral, Honey',
      isFeatured: true
    },
    { 
      id: '3', 
      name: 'Premium Espresso Roast', 
      price: 110000, 
      img: '/assets/bijikopi.jpg',
      description: 'Designed specifically for espresso enthusiasts, this robust blend cuts through milk flawlessly while remaining exceptionally smooth when pulled straight. It produces a thick crema and an intense, full-bodied experience.',
      roastLevel: 'Dark',
      tastingNotes: 'Cacao, Molasses, Earthy Spice',
      isFeatured: false
    },
  ];

  const [products, setProducts] = useState(initialProducts);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load from localStorage if available
    const savedProducts = localStorage.getItem('lyceum_products');
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {
        console.error("Failed to parse products from local storage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever products change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('lyceum_products', JSON.stringify(products));
    }
  }, [products, isLoaded]);

  const toggleFeatured = (productId) => {
    setProducts(prevProducts => {
      const product = prevProducts.find(p => p.id === productId);
      
      if (!product.isFeatured) {
        // Trying to feature it. Check if we already have 2 featured
        const featuredCount = prevProducts.filter(p => p.isFeatured).length;
        if (featuredCount >= 2) {
          alert('Maximum 2 products can be featured on the Home Page at a time. Please remove one first.');
          return prevProducts; // Do nothing
        }
      }

      // Toggle the status
      return prevProducts.map(p => 
        p.id === productId ? { ...p, isFeatured: !p.isFeatured } : p
      );
    });
  };

  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Date.now().toString(), // Simple unique ID
      isFeatured: false // Default to false
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id, updatedData) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedData } : p));
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, toggleFeatured, addProduct, updateProduct, deleteProduct, isLoaded }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}
