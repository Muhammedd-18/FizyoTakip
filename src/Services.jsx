import React from 'react';

export default function Services() {
  
  // TEDAVİ YÖNTEMLERİ VERİSİ
  const treatments = [
    {
      id: 1,
      title: "Omurga ve Postür Sağlığı",
      desc: "Bel, boyun fıtığı ve duruş bozuklukları (kifoz, skolyoz) için özel olarak geliştirilmiş egzersiz serileri. Omurganızın doğal eğrisini korumayı hedefler.",
      img: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "Sporcu Rehabilitasyonu",
      desc: "Kas yırtılmaları, menisküs ve bağ yaralanmaları sonrası sahaya dönüşü hızlandıran güçlendirme programları. Performans artışına odaklanır.",
      img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "Nörolojik Rehabilitasyon",
      desc: "İnme (felç), MS ve Parkinson gibi rahatsızlıklarda kas kontrolünü ve motor becerileri geri kazandırmaya yönelik hassas egzersizler.",
      img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      title: "Ortopedik Cerrahi Sonrası",
      desc: "Protez ameliyatları veya kırık tedavileri sonrası eklem hareket açıklığını (ROM) artırmaya yönelik, yapay zeka kontrollü güvenli hareketler.",
      img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      title: "Ofis Çalışanları İçin",
      desc: "Masa başı çalışanlarda sık görülen boyun düzleşmesi ve sırt ağrılarına karşı, ofiste bile uygulayabileceğiniz kısa ve etkili seriler.",
      img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 6,
      title: "Geriatrik (Yaşlı) Destek",
      desc: "İleri yaş grubundaki bireyler için denge kaybını önleyen, kemik erimesine karşı direnç sağlayan hafif tempolu programlar.",
      img: "https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div style={{ padding: '40px', background: '#F5F7FA', minHeight: 'calc(100vh - 80px)', fontFamily: "'Segoe UI', sans-serif" }}>
      
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* --- BAŞLIK BÖLÜMÜ --- */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ color: '#00695C', fontSize: '38px', marginBottom: '15px' }}>Hizmetlerimiz</h1>
          <p style={{ fontSize: '18px', color: '#546E7A', maxWidth: '700px', margin: '0 auto' }}>
            FizyoTakip, en son teknolojiyi tıbbi uzmanlıkla birleştirerek size özel tedavi planları sunar. İster sakatlanma sonrası, ister günlük ağrılar için; çözüm burada.
          </p>
        </div>

        {/* --- NASIL ÇALIŞIR? (İKONLU BÖLÜM) --- */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
          
          <div style={stepCardStyle}>
            <div style={stepIconStyle}>📷</div>
            <h3 style={{ color: '#37474F', marginBottom: '10px' }}>1. Görüntüleme</h3>
            <p style={{ fontSize: '14px', color: '#78909C' }}>Kameranız açılır ve yapay zeka vücut noktalarınızı saniyeler içinde haritalandırır.</p>
          </div>

          <div style={stepCardStyle}>
            <div style={stepIconStyle}>⚡</div>
            <h3 style={{ color: '#37474F', marginBottom: '10px' }}>2. Analiz & Takip</h3>
            <p style={{ fontSize: '14px', color: '#78909C' }}>Hareket açılarınız hesaplanır. Yanlış yaptığınızda sistem sizi sesli uyarır.</p>
          </div>

          <div style={stepCardStyle}>
            <div style={stepIconStyle}>📊</div>
            <h3 style={{ color: '#37474F', marginBottom: '10px' }}>3. Raporlama</h3>
            <p style={{ fontSize: '14px', color: '#78909C' }}>Gelişiminiz grafiklere dökülür ve uzman fizyoterapistimiz tarafından onaylanır.</p>
          </div>

        </div>

        {/* --- TEDAVİ YÖNTEMLERİ (RESİMLİ KARTLAR) --- */}
        <div style={{ position: 'relative' }}>
          <h2 style={{ color: '#263238', fontSize: '28px', marginBottom: '30px', borderLeft: '5px solid #00695C', paddingLeft: '15px' }}>
            Tedavi Alanlarımız
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {treatments.map(item => (
              <div key={item.id} className="service-card" style={cardStyle}>
                
                {/* Resim Alanı */}
                <div style={{ height: '200px', overflow: 'hidden', borderTopLeftRadius: '15px', borderTopRightRadius: '15px' }}>
                  <img src={item.img} alt={item.title} className="card-img" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                </div>

                {/* İçerik Alanı */}
                <div style={{ padding: '25px' }}>
                  <h3 style={{ margin: '0 0 10px 0', color: '#004D40', fontSize: '20px' }}>{item.title}</h3>
                  <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px' }}>
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>

      {/* --- CSS EFEKTLERİ --- */}
      <style>{`
        .service-card {
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
        }
        /* Resim Zoom Efekti */
        .service-card:hover .card-img {
          transform: scale(1.1);
        }
      `}</style>

    </div>
  );
}

// --- STİLLER ---
const stepCardStyle = {
  flex: 1,
  minWidth: '250px',
  background: 'white',
  padding: '30px',
  borderRadius: '20px',
  textAlign: 'center',
  boxShadow: '0 5px 15px rgba(0,0,0,0.03)',
  border: '1px solid #E0F2F1'
};

const stepIconStyle = {
  fontSize: '40px',
  background: '#E0F2F1',
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 20px auto',
  color: '#00695C'
};

const cardStyle = {
  background: 'white',
  borderRadius: '15px',
  boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
  border: '1px solid #ECEFF1',
  cursor: 'pointer'
};

const btnStyle = {
  background: 'transparent',
  border: 'none',
  color: '#00695C',
  fontWeight: 'bold',
  cursor: 'pointer',
  padding: 0,
  fontSize: '14px'
};