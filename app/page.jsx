'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useProducts } from './context/ProductContext';
import ProductCard from './components/ProductCard';

export default function Home() {
  const { products, isLoaded } = useProducts();
  const featuredProducts = products.filter(p => p.isFeatured);

  return (
    <div className="fade-in">
      <section className="hero">
        <video 
          className="hero-video" 
          autoPlay 
          muted 
          loop 
          playsInline
        >
          <source src="/assets/videoinstagram1.mp4" type="video/mp4" />
        </video>
        <div className="hero-content">
          <h1 className="hero-title">Experience True Elegance</h1>
          <p className="hero-subtitle">Premium Packaged Coffee Beans, Roasted to Perfection.</p>
          <Link href="/shop" className="btn">Shop Now</Link>
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title">Our Premium Selection</h2>
        
        {!isLoaded ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>Loading featured products...</div>
        ) : featuredProducts.length > 0 ? (
          <div className="product-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem 0', color: '#b3b0aa' }}>
            No products featured right now. Check back later!
          </div>
        )}

        <div style={{ textAlign: 'center', margin: '2rem 0' }}>
          <Link href="/shop" className="btn" style={{ padding: '1rem 3rem', fontSize: '1rem' }}>
            View All Products
          </Link>
        </div>
      </section>

      <section className="section philosophy-section">
        <div className="container philosophy-container">
          
          <div className="philosophy-text">
            <span className="philosophy-label">Our Philosophy</span>
            <h2 className="philosophy-title">
              The Lyceum<br/>Standard.
            </h2>
            <div className="philosophy-media-mobile">
              <video autoPlay muted loop playsInline>
                <source src="/assets/gallery_video4.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="philosophy-desc">
              We believe that great coffee starts with the finest beans and a meticulous roasting process. Our packaged beans are sealed for maximum freshness, ensuring that every cup you brew at home delivers an uncompromisingly rich and elegant flavor profile.
            </p>
            <Link href="/about" className="btn philosophy-btn">
              Discover Our Story
            </Link>
          </div>
          
          <div className="philosophy-media-desktop">
            <div className="decorative-box"></div>
            <video autoPlay muted loop playsInline>
              <source src="/assets/gallery_video4.mp4" type="video/mp4" />
            </video>
          </div>

        </div>
      </section>
      <section className="section container">
        <h2 className="section-title">A Glimpse of Lyceum</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <Image src="/assets/gallery1.jpg" alt="Lyceum Gallery 1" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery2.jpg" alt="Lyceum Gallery 2" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery3.jpg" alt="Lyceum Gallery 3" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery4.jpg" alt="Lyceum Gallery 4" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery5.jpg" alt="Lyceum Gallery 5" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery6.jpg" alt="Lyceum Gallery 6" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery7.jpg" alt="Lyceum Gallery 7" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery8.jpg" alt="Lyceum Gallery 8" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery9.jpg" alt="Lyceum Gallery 9" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery10.jpg" alt="Lyceum Gallery 10" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <Image src="/assets/gallery11.jpg" alt="Lyceum Gallery 11" width={400} height={400} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <video src="/assets/gallery_video1.mp4" autoPlay muted loop playsInline style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <video src="/assets/gallery_video2.mp4" autoPlay muted loop playsInline style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <video src="/assets/gallery_video3.mp4" autoPlay muted loop playsInline style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
          <video src="/assets/videoinstagram2.mp4" autoPlay muted loop playsInline style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '4px' }} />
        </div>
      </section>
    </div>
  );
}
