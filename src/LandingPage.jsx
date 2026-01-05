import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();
  const [tip, setTip] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tips = [
    "💧 Günde en az 2 litre su içmek kasların iyileşmesini hızlandırır.",
    "🚶‍♂️ Her 30 dakikada bir masa başından kalkıp 2 dakika yürümek omurganızı korur.",
    "💤 Düzenli uyku, fizik tedavinin etkisini %40 artırır.",
    "🍎 Egzersizden sonra protein ağırlıklı beslenmek kas kaybını önler.",
    "🧘‍♀️ Günde 5 dakika derin nefes egzersizi stresi azaltır ve duruşu düzeltir."
  ];

  useEffect(() => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setTip(randomTip);
  }, []);

  return (
    <div style={{ display: 'flex', flex: 1, overflow: 'hidden', background: '#F0F4F8', fontFamily: "'Segoe UI', sans-serif" }}>
      
      {/* ================= SOL SÜTUN ================= */}
      <aside style={{ width: '230px', padding: '30px 20px', background: 'white', borderRight: '1px solid #E0E0E0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexShrink: 0 }}>
        
        
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'15px', borderBottom:'1px solid #eee', paddingBottom:'5px' }}>
            <h3 style={{ margin:0, color: '#00695C', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>MENÜ</h3>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} style={{ background: 'transparent', border: 'none', fontSize: '24px', color: '#00695C', cursor: 'pointer', padding: '0 5px' }}>☰</button>
          </div>

          {isMenuOpen && (
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px', animation: 'slideDown 0.3s ease-out' }}>
              <li><button onClick={() => navigate('/login')} className="cool-btn"><span className="icon">🚀</span><span className="text">Egzersizlere Başla</span></button></li>
              <li><button onClick={() => navigate('/hakkimizda')} className="cool-btn"><span className="icon">👨‍⚕️</span><span className="text">Uzmanlarımız</span></button></li>             
              <li><button onClick={() => navigate('/hizmetlerimiz')} className="cool-btn"><span className="icon">📋</span><span className="text">Tedavi Yöntemleri</span></button></li>
              <li><button onClick={() => navigate('/iletisim')} className="cool-btn"><span className="icon">📅</span><span className="text">Bize Ulaşın</span></button></li>
            </ul>
          )}
        </div>

        <div style={{ background: '#E0F2F1', padding: '15px', borderRadius: '10px', border: '1px solid #B2DFDB' }}>
          <div style={{ fontSize: '20px', marginBottom: '5px' }}>💡 <span style={{fontSize:'12px', fontWeight:'bold', color:'#004D40'}}>İpucu</span></div>
          <p style={{ fontSize: '11px', color: '#00695C', lineHeight: '1.4', fontStyle: 'italic', margin:0 }}>"{tip}"</p>
        </div>

        <div style={{ background: '#FAFAFA', padding: '15px', borderRadius: '10px', textAlign: 'center', border: '1px solid #EEE' }}>
          <div style={{ fontSize: '24px' }}>📞</div>
          <p style={{ fontSize: '12px', color: '#666', margin: '5px 0' }}>Çağrı Merkezi</p>
          <strong style={{ color: '#00695C', fontSize: '16px' }}>444 76 96</strong>
        </div>
      </aside>


      {/* ================= ORTA SÜTUN (YENİLENEN TEKNOLOJİK MAIN) ================= */}
      <main style={{ flex: 1, padding: '40px', overflowY: 'auto', position:'relative' }}>
        
        {/* Arka Plan Süslemesi (Flu Daireler) */}
        <div style={{ position:'absolute', top:'-50px', left:'10%', width:'300px', height:'300px', background:'#4DB6AC', opacity:'0.1', borderRadius:'50%', filter:'blur(80px)', zIndex:0 }}></div>
        <div style={{ position:'absolute', bottom:'10%', right:'10%', width:'200px', height:'200px', background:'#004D40', opacity:'0.1', borderRadius:'50%', filter:'blur(60px)', zIndex:0 }}></div>

        <div style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center', position:'relative', zIndex:1 }}>
          
          {/* 1. HERO BAŞLIK ALANI */}
          <div style={{ marginBottom: '40px' }}>
            <span style={{ background:'#E0F2F1', color:'#00695C', padding:'5px 15px', borderRadius:'20px', fontSize:'12px', fontWeight:'bold', letterSpacing:'1px', border:'1px solid #B2DFDB' }}>
              YAPAY ZEKA DESTEKLİ REHABİLİTASYON
            </span>
            <h1 style={{ fontSize: '3rem', color: '#263238', margin: '20px 0', lineHeight: '1.1', fontWeight:'800' }}>
              Geleceğin Tedavisi<br/>
              <span className="gradient-text">Evinize Geldi</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#546E7A', maxWidth: '600px', margin: '0 auto' }}>
              Bilgisayarlı görü teknolojisi ile hareketlerinizi saniye saniye analiz ediyoruz. Yanlış duruşu anında tespit eden asistanınız hazır.
            </p>
          </div>

          {/* 2. TEKNOLOJİK GÖRSEL (SCANNER ANIMATION) */}
          <div className="scanner-container">
            <div className="scan-line"></div>
            <div className="scan-content">
              <div style={{ fontSize:'60px' }}>🏃‍♂️</div>
              <div style={{ fontSize:'14px', color:'#00E676', fontFamily:'monospace', marginTop:'10px' }}>
                
              </div>
            </div>
            {/* Köşe Çizgileri (Vizör Efekti) */}
            <div className="corner tl"></div>
            <div className="corner tr"></div>
            <div className="corner bl"></div>
            <div className="corner br"></div>
          </div>

          {/* 3. İSTATİSTİK ŞERİDİ */}
          <div style={{ display:'flex', justifyContent:'center', gap:'40px', margin:'40px 0', padding:'20px', background:'white', borderRadius:'15px', boxShadow:'0 5px 20px rgba(0,0,0,0.03)' }}>
            <div className="stat-item">
              <strong style={{ fontSize:'24px', color:'#00695C', display:'block' }}>%98</strong>
              <span style={{ fontSize:'13px', color:'#78909C' }}>Doğruluk Oranı</span>
            </div>
            <div className="stat-item">
              <strong style={{ fontSize:'24px', color:'#00695C', display:'block' }}>24/7</strong>
              <span style={{ fontSize:'13px', color:'#78909C' }}>Kesintisiz Erişim</span>
            </div>
          </div>

          {/* 4. AKSİYON BUTONLARI */}
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '60px' }}>
            <button onClick={() => navigate('/login')} className="main-cta-btn primary">
              Hemen Başla ⚡
            </button>
            <button onClick={() => navigate('/hizmetlerimiz')} className="main-cta-btn secondary">
              Teknolojiyi Keşfet
            </button>
          </div>

          {/* 5. ÖZELLİK KARTLARI (GLASS DESIGN) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', textAlign: 'left' }}>
            
            <div className="glass-card">
              <div className="card-icon">🧠</div>
              <h3>AI Görüntü İşleme</h3>
              <p>Kameranızdan gelen veriyi işleyerek iskelet sisteminizi 3 boyutlu modelle eşleştirir.</p>
            </div>

            <div className="glass-card">
              <div className="card-icon">📈</div>
              <h3>Big Data Analizi</h3>
              <p>Gelişim verileriniz bulutta işlenir ve doktorunuz için anlamlı grafiklere dönüşür.</p>
            </div>

            <div className="glass-card">
              <div className="card-icon">🛡️</div>
              <h3>Akıllı Güvenlik</h3>
              <p>Hareket limitlerini aştığınızda sistem sizi sesli uyararak sakatlanmayı önler.</p>
            </div>

          </div>

        </div>
      </main>


      {/* ================= SAĞ SÜTUN ================= */}
      <aside style={{ width: '230px', padding: '20px', background: 'white', borderLeft: '1px solid #E0E0E0', display: 'flex', flexDirection: 'column', gap:'10px', flexShrink: 0 }}>
        <h3 style={sidebarTitleStyle}>Fırsatlar</h3>
        <a href="https://www.instagram.com/odakvipkurs/" target="_blank" rel="noopener noreferrer" style={{ display: 'block', width: '100%', height: '500px', borderRadius: '10px', overflow: 'hidden', border: '2px solid #00695C', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', cursor: 'pointer', transition: 'transform 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
          <img src="/reklam.jpg" alt="Odak VIP Kurs Reklamı" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </a>
        <div style={{ marginTop:'auto', fontSize:'10px', color:'#ccc', textAlign:'center' }}>Sponsorlu Bağlantı</div>
      </aside>


      {/* --- TÜM CSS EFEKTLERİ --- */}
      <style>{`
        /* Gradyan Yazı Efekti */
        .gradient-text {
          background: linear-gradient(90deg, #004D40, #1DE9B6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Scanner (Tarayıcı) Alanı */
        .scanner-container {
          width: 250px;
          height: 180px;
          margin: 0 auto;
          background: #263238;
          border-radius: 10px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          border: 1px solid #37474F;
        }

        /* İçerik */
        .scan-content {
          text-align: center;
          z-index: 2;
        }

        /* Hareket Eden Yeşil Lazer Çizgisi */
        .scan-line {
          position: absolute;
          width: 100%;
          height: 2px;
          background: #00E676;
          box-shadow: 0 0 10px #00E676, 0 0 20px #00E676;
          top: 0;
          left: 0;
          z-index: 3;
          animation: scanning 2s linear infinite;
        }

        @keyframes scanning {
          0% { top: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }

        /* Köşe Çizgileri (Vizör) */
        .corner {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 2px solid #00E676;
          z-index: 4;
        }
        .tl { top: 10px; left: 10px; border-right: none; border-bottom: none; }
        .tr { top: 10px; right: 10px; border-left: none; border-bottom: none; }
        .bl { bottom: 10px; left: 10px; border-right: none; border-top: none; }
        .br { bottom: 10px; right: 10px; border-left: none; border-top: none; }


        /* Butonlar */
        .main-cta-btn {
          padding: 15px 40px;
          font-size: 16px;
          border-radius: 30px;
          cursor: pointer;
          font-weight: bold;
          transition: 0.3s;
          border: none;
        }
        .primary {
          background: #00695C;
          color: white;
          box-shadow: 0 5px 15px rgba(0, 105, 92, 0.4);
        }
        .primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 105, 92, 0.6);
        }
        .secondary {
          background: white;
          color: #00695C;
          border: 2px solid #00695C;
        }
        .secondary:hover {
          background: #E0F2F1;
        }

        /* Glassmorphism Kartlar */
        .glass-card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          padding: 25px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow: 0 4px 15px rgba(0,0,0,0.03);
          transition: 0.3s;
        }
        .glass-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          border-color: #4DB6AC;
        }
        .glass-card h3 {
          color: #004D40;
          margin: 15px 0 10px 0;
          font-size: 18px;
        }
        .glass-card p {
          color: #546E7A;
          font-size: 13px;
          line-height: 1.5;
        }
        .card-icon {
          font-size: 30px;
          background: #E0F2F1;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          margin-bottom: 10px;
        }

        /* Diğer Animasyonlar */
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .cool-btn { width: 100%; padding: 12px 15px; border: none; background: white; color: #455A64; font-size: 14px; font-weight: 600; cursor: pointer; border-radius: 8px; text-align: left; display: flex; align-items: center; gap: 12px; position: relative; overflow: hidden; transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); box-shadow: 0 2px 5px rgba(0,0,0,0.05); border: 1px solid #eee; }
        .cool-btn:hover { color: white; transform: translateX(8px); box-shadow: 0 5px 15px rgba(0, 105, 92, 0.3); border-color: #00695C; }
        .cool-btn::before { content: ""; position: absolute; top: 0; left: 0; width: 0%; height: 100%; background: linear-gradient(90deg, #00695C, #4DB6AC); transition: width 0.4s ease; z-index: 0; }
        .cool-btn:hover::before { width: 100%; }
        .cool-btn .text, .cool-btn .icon { position: relative; z-index: 1; }
        .cool-btn:hover .icon { transform: scale(1.2) rotate(10deg); transition: transform 0.3s; }
      `}</style>
    </div>
  );
}

// Inline Styles
const sidebarTitleStyle = {
  color: '#00695C', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px', borderBottom:'1px solid #eee', paddingBottom:'5px'
};