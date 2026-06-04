import './globals.css';
import Link from 'next/link';
import Image from 'next/image';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import CartLink from './components/CartLink';
import FloatingCart from './components/FloatingCart';

export const metadata = {
  metadataBase: new URL('http://localhost:3000'), // Change to actual production URL later
  title: 'Lyceum Roastery | Premium Coffee Beans',
  description: 'Lyceum Roastery offers premium packaged coffee beans. Explore our curated selection of high-quality coffee roasted to perfection in Malang, Indonesia.',
  keywords: ['kopi', 'roastery', 'malang', 'coffee beans', 'premium coffee', 'arabica', 'robusta', 'espresso', 'lyceum roastery'],
  icons: {
    icon: '/assets/logo.jpg',
    apple: '/assets/logo.jpg',
  },
  openGraph: {
    title: 'Lyceum Roastery | Premium Coffee Beans',
    description: 'Experience True Elegance in every cup. Premium packaged coffee beans, roasted to perfection in Malang.',
    url: '/',
    siteName: 'Lyceum Roastery',
    images: [
      {
        url: '/assets/logo.jpg', 
        width: 800,
        height: 800,
        alt: 'Lyceum Roastery Logo',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lyceum Roastery | Premium Coffee',
    description: 'Experience True Elegance in every cup. Premium packaged coffee beans.',
    images: ['/assets/logo.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body suppressHydrationWarning>
        <ProductProvider>
        <CartProvider>
          <header className="header">
            <div className="container flex items-center justify-between">
              <Link href="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Image src="/assets/logo.jpg" alt="Lyceum Roastery Logo" width={50} height={50} style={{ borderRadius: '50%', objectFit: 'cover' }} />
                <span className="logo-text">LYCEUM ROASTERY</span>
              </Link>
              <nav className="nav flex gap-8">
                <Link href="/">Home</Link>
                <Link href="/shop">Shop</Link>
                <CartLink />
              </nav>
            </div>
          </header>
          <main>{children}</main>
        <footer className="footer" style={{ padding: '4rem 0 2rem', borderTop: '1px solid var(--border)', marginTop: '4rem' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', textAlign: 'left', marginBottom: '3rem' }}>
            <div>
              <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--foreground)' }}>Lyceum Roastery</h3>
              <p style={{ color: '#b3b0aa', lineHeight: '1.6', fontSize: '0.875rem' }}>
                Premium Packaged Coffee Beans, Roasted to Perfection.<br/>
                Experience True Elegance in every cup.
              </p>
            </div>
            <div>
              <h3 style={{ fontFamily: 'Inter', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.5rem', color: 'var(--primary)' }}>Location</h3>
              <p style={{ color: '#b3b0aa', lineHeight: '1.6', fontSize: '0.875rem' }}>
                <a href="https://maps.google.com/?q=Jl.+Tlaga+Warna+Blk.+C+No.10,+Tlogomas,+Kec.+Lowokwaru,+Kota+Malang,+Jawa+Timur+65144" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                  Jl. Tlaga Warna Blk. C No.10, Tlogomas,<br/>
                  Kec. Lowokwaru, Kota Malang,<br/>
                  Jawa Timur 65144
                </a>
              </p>
            </div>
            <div>
              <h3 style={{ fontFamily: 'Inter', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.5rem', color: 'var(--primary)' }}>Connect & Shop</h3>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <a href="https://shopee.co.id/lyceumroasterycompany" target="_blank" rel="noopener noreferrer" className="social-link">
                  <Image src="/assets/shopee.png" alt="Shopee" width={36} height={36} style={{ borderRadius: '8px', objectFit: 'contain', backgroundColor: 'white', padding: '4px' }} />
                </a>
                <a href="https://www.tokopedia.com/lyceumroasteryco" target="_blank" rel="noopener noreferrer" className="social-link">
                  <Image src="/assets/tokopedia.png" alt="Tokopedia" width={36} height={36} style={{ borderRadius: '8px', objectFit: 'contain', backgroundColor: 'white', padding: '4px' }} />
                </a>
                <a href="https://api.whatsapp.com/send/?phone=6285111032022&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="social-link">
                  <Image src="/assets/whatsapp.png" alt="WhatsApp" width={36} height={36} style={{ borderRadius: '8px', objectFit: 'contain', backgroundColor: 'white', padding: '4px' }} />
                </a>
              </div>
            </div>
          </div>
          <div className="container" style={{ textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
            <p style={{ color: '#888', fontSize: '0.875rem' }}>&copy; {new Date().getFullYear()} Lyceum Roastery. All rights reserved.</p>
          </div>
        </footer>
        <FloatingCart />
        </CartProvider>
        </ProductProvider>
      </body>
    </html>
  );
}
