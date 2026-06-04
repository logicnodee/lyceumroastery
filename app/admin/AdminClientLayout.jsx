'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminClientLayout({ children }) {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Orders', path: '/admin/orders' },
    { name: 'Products', path: '/admin/products' },
  ];

  return (
    <>
      {/* Hide the global header and footer for the Admin section */}
      <style>{`
        .header, .footer { display: none !important; }
        body { margin: 0; padding: 0; }
      `}</style>
      
      <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--background)' }}>
        <aside style={{ width: '250px', backgroundColor: 'var(--surface)', borderRight: '1px solid var(--border)', color: 'white', padding: '2rem' }}>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.25rem', marginBottom: '2rem' }}>Admin Panel</h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link 
                  key={link.path}
                  href={link.path} 
                  style={{ 
                    color: isActive ? 'var(--primary)' : '#b3b0aa', 
                    textDecoration: 'none',
                    padding: '0.75rem 1rem',
                    borderRadius: '4px',
                    backgroundColor: isActive ? 'rgba(212, 163, 115, 0.1)' : 'transparent',
                    fontWeight: isActive ? '600' : '400',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
            
            <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
              <Link href="/" style={{ color: '#b3b0aa', fontSize: '0.875rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>&larr;</span> Back to Shop
              </Link>
            </div>
          </nav>
        </aside>
        <main style={{ flex: 1, padding: '3rem', overflowY: 'auto', height: '100vh' }}>
          <div style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border)', color: 'var(--foreground)' }}>
            {children}
          </div>
        </main>
      </div>
    </>
  );
}
