import Image from 'next/image';

export const metadata = {
  title: 'About Us | Lyceum Roastery',
  description: 'Learn about the history and philosophy of Lyceum Roastery, born in the heart of Malang, East Java.',
};

export default function AboutPage() {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero" style={{ minHeight: '50vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Image 
          src="/assets/gallery1.jpg" 
          alt="About Lyceum Roastery" 
          fill
          style={{ objectFit: 'cover', filter: 'brightness(0.3)' }}
          priority
        />
        <div className="hero-content" style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 2rem' }}>
          <h1 className="hero-title" style={{ fontSize: '4rem', marginBottom: '1rem' }}>Our Story</h1>
          <p className="hero-subtitle" style={{ fontSize: '1.25rem', letterSpacing: '2px' }}>Born in Malang. Crafted for the World.</p>
        </div>
      </section>

      {/* History Section */}
      <section className="section container" style={{ padding: '6rem 2rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="section-title">The Heart of Coffee</h2>
          <p style={{ color: '#b3b0aa', fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            Berawal dari udara sejuk dan tradisi ngopi yang kental di kota Malang, Jawa Timur, 
            Lyceum Roastery lahir dari gairah sederhana: menghadirkan secangkir kopi yang tak sekadar 
            menghilangkan kantuk, tetapi memberikan pengalaman rasa yang elegan dan berkesan.
          </p>
          <p style={{ color: '#b3b0aa', fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '5rem' }}>
            Kami memilih nama "Lyceum"—sebuah tempat pembelajaran pada zaman Yunani kuno—karena 
            kami percaya bahwa dunia kopi adalah perjalanan belajar yang tak pernah usai. Dari memilih 
            biji mentah (<i>green beans</i>) terbaik, meracik profil pemanggangan (<i>roasting</i>) yang presisi, 
            hingga memastikan setiap kemasan kedap udara menjaga kesegaran aromanya.
          </p>
        </div>

        {/* Story Grid 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center', marginBottom: '5rem' }}>
          <div style={{ position: 'relative', height: '400px', width: '100%' }}>
            <Image src="/assets/gallery2.jpg" alt="Roasting Process" fill style={{ objectFit: 'cover', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }} />
          </div>
          <div>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--foreground)' }}>
              Dedikasi pada Kualitas
            </h3>
            <p style={{ color: '#b3b0aa', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '1rem' }}>
              Setiap <i>batch</i> kopi yang keluar dari mesin sangrai kami telah melewati proses <i>quality control</i> yang ketat. 
              Kami merangkul petani kopi lokal dan memadukannya dengan teknik pemanggangan modern untuk menonjolkan 
              karakter unik dari setiap biji kopi.
            </p>
            <p style={{ color: '#b3b0aa', lineHeight: '1.8', fontSize: '1.1rem' }}>
              Tidak ada kompromi dalam hal kualitas. Kami memanggang dalam jumlah kecil (*small-batch roasting*) 
              agar konsistensi rasa selalu terjaga dengan sempurna sebelum sampai ke tangan Anda.
            </p>
          </div>
        </div>
        
        {/* Story Grid 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div style={{ order: 2 }}>
            <div style={{ position: 'relative', height: '400px', width: '100%' }}>
              <Image src="/assets/gallery4.jpg" alt="Premium Coffee Beans" fill style={{ objectFit: 'cover', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }} />
            </div>
          </div>
          <div style={{ order: 1 }}>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--foreground)' }}>
              Dari Malang untuk Indonesia
            </h3>
            <p style={{ color: '#b3b0aa', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '1rem' }}>
              Kota Malang bukan hanya rumah bagi <i>roastery</i> kami, tetapi juga sumber inspirasi terbesar kami. 
              Dikelilingi oleh dataran tinggi dan perkebunan, kami memahami betul esensi dari hasil bumi yang berkualitas.
            </p>
            <p style={{ color: '#b3b0aa', lineHeight: '1.8', fontSize: '1.1rem' }}>
              Kami bangga dapat mendistribusikan hasil karya seni sangrai kami ke seluruh penjuru Nusantara, 
              memastikan bahwa di manapun Anda berada, Anda dapat menyeduh dan menikmati keanggunan sejati dalam secangkir Lyceum.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
