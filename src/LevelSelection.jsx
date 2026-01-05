import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { exerciseList } from './exerciseData';

export default function LevelSelection() {
  const { bolge } = useParams();
  const data = exerciseList[bolge];
  const [completedLevels, setCompletedLevels] = useState([]);

  const levelConfig = {
    1: { color: '#00E676', glow: '0 0 15px #00E676', icon: '▂', title: 'Başlangıç' }, 
    2: { color: '#FFC107', glow: '0 0 15px #FFC107', icon: '▂▃', title: 'Orta Seviye' }, 
    3: { color: '#FF5252', glow: '0 0 15px #FF5252', icon: '▂▃▅', title: 'İleri Seviye' } 
  };

  useEffect(() => {
    const fetchProgress = async () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        const userId = user.id || user._id;

        try {
          const response = await fetch(`http://localhost:5000/api/progress/${userId}`);
          if (response.ok) {
            const progressData = await response.json();
            const myLevels = progressData
              .filter(item => item.bolge === bolge)
              .map(item => item.seviye);
            setCompletedLevels(myLevels);
          }
        } catch (error) {
          console.error("Veri çekilemedi:", error);
        }
      }
    };
    fetchProgress();
  }, [bolge]);

  if (!data) return <div style={{color:'white', padding:'20px'}}>Bölge bulunamadı</div>;

  return (
    // Padding azaltıldı (40px -> 20px)
    <div style={{ padding: '20px', height: '100%', background: 'linear-gradient(to bottom right, #FAFAFA, #E0F2F1)', display:'flex', flexDirection:'column', justifyContent:'center' }}>
      
      {/* --- BAŞLIK ALANI (Daha Kompakt) --- */}
      <div style={{ marginBottom: '25px', textAlign: 'center' }}>
        <span style={{ background:'#E0F2F1', color:'#00695C', padding:'4px 12px', borderRadius:'15px', fontSize:'11px', fontWeight:'bold', letterSpacing:'1px', border:'1px solid #B2DFDB' }}>
          GÖREV SEÇİMİ
        </span>
        {/* Font küçültüldü: 32px -> 24px */}
        <h2 style={{ color: '#004D40', fontSize: '24px', margin: '10px 0 5px 0', fontWeight: '800' }}>
          {data.title} Egzersizleri
        </h2>
        <p style={{ color: '#546E7A', fontSize: '14px', maxWidth: '600px', margin: '0 auto' }}>
          Yapay zeka destekli analiz için seviyenizi seçin.
        </p>
      </div>

      {/* --- KARTLAR GRID --- */}
      <div className="level-grid">
        {[1, 2, 3].map((level) => {
          const isDone = completedLevels.includes(level);
          const config = levelConfig[level];

          return (
            <Link 
              key={level} 
              to={`/dashboard/egzersiz/${bolge}/${level}`} 
              className={`tech-card level-${level} ${isDone ? 'completed' : ''}`}
              style={{ '--glow-color': config.glow, '--accent-color': config.color }}
            >
              
              {isDone && (
                <div className="completed-badge">
                  <span>✓ BİTTİ</span>
                </div>
              )}

              <div style={{ position: 'relative', zIndex: 2 }}>
                
                
                <div className="level-icon" style={{ color: config.color }}>
                  {config.icon}
                </div>

                
                <h3 style={{ fontSize: '20px', margin: '5px 0', color: '#263238' }}>
                  Seviye {level}
                </h3>
                <div style={{ color: config.color, fontWeight: 'bold', marginBottom: '10px', letterSpacing:'0.5px', fontSize:'12px', textTransform:'uppercase' }}>
                  {config.title}
                </div>
                
                
                <p style={{ color: '#546E7A', fontSize: '13px', lineHeight: '1.4', margin: '0 0 15px 0' }}>
                  {level === 1 ? 'Başlangıç için temel hareketler.' : 
                   level === 2 ? 'Esnekliği artıran orta düzey.' : 
                   'Güç ve dayanıklılık odaklı.'}
                </p>

                <div className="card-action">
                  {isDone ? 'Tekrar' : 'Başla'} <span style={{fontSize:'12px'}}>➜</span>
                </div>
              </div>
              
              <div className="bg-effect"></div>
            </Link>
          );
        })}
      </div>

      <style>{`
        .level-grid {
          display: grid;
          /* Kartlar arası boşluk ve genişlik küçültüldü */
          gridTemplateColumns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 15px; 
          max-width: 900px;
          margin: 0 auto;
          width: 100%;
        }

        .tech-card {
          position: relative;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          border-radius: 20px; /* Radius azaltıldı */
          padding: 20px 15px; /* İç boşluk (padding) ciddi oranda azaltıldı */
          text-align: center;
          text-decoration: none;
          border: 2px solid transparent;
          background-clip: padding-box;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .tech-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: var(--glow-color);
          border-color: var(--accent-color);
        }

        .level-icon {
          font-size: 30px; /* İkon küçültüldü (40->30) */
          line-height: 1;
          margin-bottom: 10px;
          text-shadow: 0 0 10px currentColor;
        }

        .bg-effect {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: 
            radial-gradient(circle at 10% 10%, rgba(var(--accent-rgb), 0.05) 0%, transparent 20%),
            radial-gradient(circle at 90% 90%, rgba(var(--accent-rgb), 0.05) 0%, transparent 20%);
          opacity: 0;
          transition: 0.4s;
          z-index: 1;
        }
        .tech-card:hover .bg-effect {
          opacity: 1;
        }

        .card-action {
          padding: 8px 15px; /* Buton inceltildi */
          background: #ECEFF1;
          color: #546E7A;
          border-radius: 10px;
          font-weight: bold;
          font-size: 13px; /* Buton yazısı küçültüldü */
          transition: 0.3s;
          display: inline-block;
        }
        .tech-card:hover .card-action {
          background: var(--accent-color);
          color: white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }

        .tech-card.completed {
          background: #E8F5E9;
          border-color: #4CAF50;
        }
        .tech-card.completed .level-icon {
          color: #4CAF50 !important;
          text-shadow: 0 0 10px #4CAF50;
        }
        
        .completed-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: #4CAF50;
          color: white;
          padding: 4px 10px;
          border-radius: 15px;
          font-size: 10px; /* Badge küçültüldü */
          font-weight: bold;
          box-shadow: 0 2px 8px rgba(76, 175, 80, 0.3);
          z-index: 3;
        }
        .tech-card.completed:hover .card-action {
           background: #4CAF50;
        }
      `}</style>
    </div>
  );
}