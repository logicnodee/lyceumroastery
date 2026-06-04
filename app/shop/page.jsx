'use client';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';

export default function Shop() {
  const { products, isLoaded } = useProducts();

  if (!isLoaded) {
    return <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>Loading products...</div>;
  }

  return (
    <div className="fade-in container" style={{ padding: '6rem 2rem' }}>
      <h1 className="section-title">Shop Our Coffee</h1>
      <p style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 4rem' }}>
        Discover our premium range of packaged coffee beans, carefully selected and roasted to bring out their unique characteristics.
      </p>
      
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
