import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { exerciseList } from './exerciseData';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tip, setTip] = useState("");

  // --- İSTATİSTİK STATE'LERİ ---
  const [stats, setStats] = useState({
    total: 15,    
    completed: 0, 
    remaining: 15,
    percent: 0
  });

  const tips = [
    "💡 Egzersiz öncesi 5 dakika ısınmak, sakatlanma riskini %70 azaltır.",
    "💧 Kas onarımı için antrenman sonrası ilk 30 dakika içinde su için.",
    "🧠 Düzenli egzersiz, beyne giden kan akışını artırarak odaklanmayı güçlendirir.",
    "🧘‍♂️ Duruş bozukluğunu düzeltmek, gün içindeki yorgunluk hissini azaltır.",
    "🚀 Bugün atacağın küçük bir adım, yarınki büyük değişimin başlangıcıdır."
  ];

  useEffect(() => {
    // 1. Kullanıcıyı LocalStorage'dan al
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
      return;
    }
    
    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);

    // 2. VERİTABANINDAN İLERLEMEYİ ÇEK
    const fetchProgressFromDB = async () => {
      try {
        const userId = parsedUser.id || parsedUser._id;
        // Backend'e istek atıyoruz
        const response = await fetch(`http://localhost:5000/api/progress/${userId}`);
        const progressData = await response.json(); 
        
        // progressData şuna benzer: 
        // [{bolge: 'bas-boyun', seviye: 1}, {bolge: 'kol-omuz', seviye: 1}]

        // --- HESAPLAMA ---
        let totalSessions = 0;
        
        // Toplam seans sayısını hesapla (Senin verine göre 15)
        Object.values(exerciseList).forEach(bolge => {
            totalSessions += Object.keys(bolge.levels).length;
        });

       
        // (API'den gelen veri sayısı = tamamlanan seans sayısı)
        const completedSessions = progressData.length;

        // Mantıksal koruma (Tamamlanan toplamdan büyük olamaz)
        const safeCompleted = Math.min(completedSessions, totalSessions);
        
        const remaining = totalSessions - safeCompleted;
        const percentage = totalSessions > 0 ? Math.round((safeCompleted / totalSessions) * 100) : 0;

        setStats({
          total: totalSessions,
          completed: safeCompleted,
          remaining: remaining,
          percent: percentage
        });

      } catch (error) {
        console.error("Veritabanı bağlantı hatası:", error);
        
      }
    };

    fetchProgressFromDB();
    setTip(tips[Math.floor(Math.random() * tips.length)]);

  }, [navigate]);

  if (!user) return null;

  return (
    <div style={{ padding: '30px', background: '#F5F7FA', minHeight: 'calc(100vh - 80px)', fontFamily: "'Segoe UI', sans-serif'" }}>
      
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* --- 1. KARŞILAMA --- */}
        <div className="welcome-banner">
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Hoş Geldin, {user?.name || 'Sporcu'}! </h1>
            <p style={{ margin: '5px 0 0 0', opacity: 0.9 }}>
              {stats.percent === 100 
                ? "Mükemmel! Tüm programı tamamladın." 
                : `Toplam ${stats.total} seanslık programın devam ediyor.`}
            </p>
          </div>
          <div style={{ fontSize: '40px' }}>✨</div>
        </div>

        {/* --- GRID --- */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginTop: '30px' }}>
          
          {/* --- 2. AKSİYON KARTI --- */}
          <div 
            className="action-card glow-effect" 
            style={{ gridRow: 'span 2' }}
            onClick={() => navigate('/dashboard/egzersiz/bas-boyun')}
          >
            <div className="pulse-animation">🧘‍♂️</div>
            <h2 style={{ color: '#004D40', fontSize: '24px', marginBottom: '10px' }}>
               {stats.percent === 100 ? "Tekrar Yap" : "Seansa Devam Et"}
            </h2>
            <p style={{ color: '#546E7A', marginBottom: '20px' }}>
               {stats.percent === 100 
                 ? "Formunu korumak için egzersizleri tekrar edebilirsin." 
                 : "AI asistanın veritabanı ile senkronize. Kaldığın yerden devam et."}
            </p>
            <button className="start-button">Başla</button>
          </div>

          {/* --- 3. İLERLEME DURUMU (API VERİSİ) --- */}
          <div className="dashboard-card progress-card">
            <h3 style={cardTitleStyle}>Genel İlerleme</h3>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '15px' }}>
              
              <div className="progress-ring" style={{ '--percentage': stats.percent }}>
                <div className="progress-ring-inner">
                  <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#00695C' }}>%{stats.percent}</span>
                </div>
              </div>

            </div>
            <p style={{ textAlign: 'center', fontSize: '13px', color: '#666', marginTop: '10px' }}>
              {stats.completed} / {stats.total} seans tamamlandı.
            </p>
          </div>

          {/* --- 4. İSTATİSTİKLER --- */}
          <div className="dashboard-card stat-card" style={{ background: '#E8F5E9' }}>
            <div style={{ fontSize: '30px', marginBottom: '10px' }}>🔥</div>
            <div>
              <h3 style={{ margin: 0, color: '#2E7D32', fontSize: '16px' }}>Kalan</h3>
              <strong style={{ fontSize: '24px', color: '#1B5E20' }}>{stats.remaining}</strong>
            </div>
          </div>

           <div className="dashboard-card stat-card" style={{ background: '#E3F2FD' }}>
            
            <div>
              <h3 style={{ margin: 0, color: '#1565C0', fontSize: '16px' }}>Puan</h3>
              <strong style={{ fontSize: '24px', color: '#0D47A1' }}>{stats.completed * 100} P</strong>
            </div>
          </div>

        </div>

         {/* --- 5. İPUCU --- */}
         <div className="dashboard-card tip-card" style={{ marginTop: '25px', display: 'flex', gap: '15px', alignItems: 'center' }}>
            <div style={{ fontSize: '30px', background: '#FFF9C4', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>💡</div>
            <div>
              <strong style={{ color: '#F57F17' }}>Günün Notu</strong>
              <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#555', fontStyle: 'italic' }}>
                "{tip}"
              </p>
            </div>
         </div>

      </div>

      <style>{`
        .dashboard-card { background: white; padding: 25px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); border: 1px solid #ECEFF1; transition: transform 0.3s; }
        .dashboard-card:hover { transform: translateY(-3px); }
        .welcome-banner { background: linear-gradient(135deg, #00695C, #4DB6AC); color: white; padding: 30px; border-radius: 20px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 10px 25px rgba(0, 105, 92, 0.2); position: relative; overflow: hidden; }
        .welcome-banner::before { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%); animation: rotateGradient 15s linear infinite; }
        @keyframes rotateGradient { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .action-card { background: white; padding: 30px; border-radius: 20px; box-shadow: 0 10px 30px rgba(0, 105, 92, 0.1); border: 2px solid transparent; cursor: pointer; text-align: center; position: relative; overflow: hidden; transition: all 0.3s; }
        .glow-effect:hover { border-color: #4DB6AC; box-shadow: 0 15px 40px rgba(0, 105, 92, 0.2); }
        .pulse-animation { font-size: 60px; margin-bottom: 20px; display: inline-block; position: relative; }
        .pulse-animation::after { content: ''; position: absolute; width: 100%; height: 100%; top: 0; left: 0; background: rgba(77, 182, 172, 0.2); border-radius: 50%; z-index: -1; animation: pulse 2s infinite; }
        @keyframes pulse { 0% { transform: scale(1); opacity: 0.8; } 70% { transform: scale(1.5); opacity: 0; } 100% { transform: scale(1); opacity: 0; } }
        .start-button { background: #00695C; color: white; border: none; padding: 12px 30px; border-radius: 30px; font-size: 16px; font-weight: bold; cursor: pointer; transition: 0.3s; }
        .action-card:hover .start-button { transform: scale(1.05); background: #004D40; }
        .progress-ring { width: 100px; height: 100px; border-radius: 50%; background: conic-gradient(#00695C calc(var(--percentage) * 1%), #E0F2F1 0); display: flex; align-items: center; justify-content: center; position: relative; }
        .progress-ring-inner { width: 80px; height: 80px; background: white; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .stat-card { display: flex; align-items: center; gap: 15px; }
      `}</style>
    </div>
  );
}

const cardTitleStyle = { margin: '0 0 15px 0', fontSize: '16px', color: '#455A64', fontWeight: '600' };