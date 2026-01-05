import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate, Outlet, useNavigate, useLocation } from 'react-router-dom'
import './App.css'

import LandingPage from './LandingPage'
import LevelSelection from './LevelSelection'
import ExerciseSession from './ExerciseSession'
import Contact from './Contact'
import Services from './Services'
import About from './About'
import AuthForm from './AuthForm' 
import AdminPanel from './AdminPanel';

import Dashboard from './Dashboard';

import { exerciseList } from './exerciseData'

function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  )
}

function App() {
  const location = useLocation(); 
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return !!localStorage.getItem('user');
  });

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setUser(JSON.parse(localStorage.getItem('user')));
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUser(null); 
    navigate('/');
  };

  const isAdmin = user && user.email === 'admin@fizyotakip.com';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      
      {/* --- HEADER --- */}
      {!location.pathname.includes('/admin') && (
        <header className="animated-header">
          
          {/* LOGO KISMI */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', zIndex: 10 }}>
            
            <div style={{ position: 'relative', display: 'inline-block' }}>
                
                {/* Ana Metin */}
                <span style={{ 
                  fontSize: '28px', 
                  fontWeight: '800', 
                  letterSpacing: '1px', 
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  position: 'relative',
                  zIndex: 1
                }}>
                  FizyoTakip
                </span>

                {/* 🟢 YEŞİL NOKTA  */}
                <span style={{ 
                  position: 'absolute',
                  top: '7px',     
                  left: '10%',    
                  height: '9px',  
                  width: '9px',   
                  background: '#69F0AE', 
                  borderRadius: '50%', 
                  boxShadow: '0 0 10px #69F0AE', 
                  zIndex: 2
                }}></span>

                 {/* 🔴 KIRMIZI NOKTA */}
                <span style={{ 
                  position: 'absolute',
                  top: '7px',      
                  left: '82%',     
                  height: '9px',   
                  width: '9px',    
                  background: '#FF5252', 
                  borderRadius: '50%', 
                  boxShadow: '0 0 10px #FF5252', 
                  zIndex: 2
                }}></span>
            </div>
          </Link>
          
          {/* NAVİGASYON */}
          <nav style={{ display: 'flex', gap: '15px', alignItems: 'center', zIndex: 10 }}>
            
            {isAdmin && (
              <Link 
                to="/admin" 
                className="nav-link glass-btn" 
                style={{ color: '#FFD54F', border: '1px solid rgba(255, 213, 79, 0.5)' }}
              >
                🛠 Admin
              </Link>
            )}

            <Link to="/" className="nav-link">Ana Sayfa</Link>
            <Link to="/hizmetlerimiz" className="nav-link">Hizmetlerimiz</Link>
            <Link to="/hakkimizda" className="nav-link">Hakkımızda</Link>
            <Link to="/iletisim" className="nav-link">İletişim</Link>
            
            {!isLoggedIn ? (
              <Link 
                to="/login"
                className="auth-btn"
              >
                Giriş / Kayıt
              </Link>
            ) : (
              <div style={{display:'flex', alignItems:'center', gap:'15px'}}>
                <span style={{fontSize:'14px', color:'rgba(255,255,255,0.9)', fontWeight:'500'}}>
                  {user?.name}
                </span>
                <button 
                  onClick={handleLogout}
                  className="logout-btn"
                >
                  Çıkış
                </button>
              </div>
            )}
          </nav>

          <div className="header-overlay"></div>
        </header>
      )}

      {/* --- ROUTES --- */}
      <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
        <Routes>
          <Route 
            path="/" 
            element={
              !isLoggedIn ? <LandingPage /> : 
              isAdmin ? <LandingPage /> : 
              <Navigate to="/dashboard" /> 
            } 
          />

          <Route path="/iletisim" element={<Contact />} />
          <Route path="/hizmetlerimiz" element={<Services />} />
          <Route path="/hakkimizda" element={<About />} />
          
          <Route 
            path="/login" 
            element={
              !isLoggedIn ? 
              <AuthForm onLoginSuccess={handleLoginSuccess} /> : 
              isAdmin ? <Navigate to="/" /> : 
              <Navigate to="/dashboard" />
            } 
          />
          
          <Route 
            path="/admin" 
            element={
              isAdmin ? <AdminPanel /> : <Navigate to="/login" />
            } 
          />

          <Route path="/dashboard" element={isLoggedIn ? <DashboardLayout /> : <Navigate to="/login" />}>
              <Route index element={<Dashboard />} /> 
              <Route path="egzersiz/:bolge" element={<LevelSelection />} />
              <Route path="egzersiz/:bolge/:seviye" element={<ExerciseSession />} />
          </Route>

        </Routes>
      </div>

      {/* --- FOOTER --- */}
      {!location.pathname.includes('/admin') && (
        <footer style={{ 
          background: '#004D40', 
          color: '#B2DFDB', 
          overflow: 'hidden', 
          position: 'relative', 
          height: '40px', 
          display: 'flex', 
          alignItems: 'center',
          flexShrink: 0
        }}>
          <div style={{ position: 'absolute', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
            <div className="scrolling-text">
              Tüm Hakları Saklıdır © 2025 - FizyoTakip Rehabilitasyon Sistemleri &nbsp;&nbsp;|&nbsp;&nbsp; İstanbul Topkapı Üniversitesi Mühendislik Fakültesi Final Sınavı Projesi
            </div>
          </div>
        </footer>
      )}

      {/* --- CSS EFEKTLERİ --- */}
      <style>{`
        .animated-header {
          background: linear-gradient(-45deg, #00332c, #009688, #4DB6AC, #00332c);
          background-size: 400% 400%;
          animation: gradientFlow 12s ease infinite;
          padding: 15px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          position: relative;
          z-index: 10;
          overflow: hidden;
          flex-shrink: 0;
        }

        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .header-overlay {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(to right, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%);
          transform: skewX(-20deg) translateX(-150%);
          animation: shineEffect 8s infinite linear;
          pointer-events: none;
        }

        @keyframes shineEffect {
          0% { transform: skewX(-20deg) translateX(-150%); }
          20% { transform: skewX(-20deg) translateX(150%); }
          100% { transform: skewX(-20deg) translateX(150%); }
        }

        .nav-link { color: rgba(255,255,255,0.85); text-decoration: none; font-size: 15px; font-weight: 500; transition: all 0.3s; position: relative; }
        .nav-link:hover { color: white; transform: translateY(-1px); }
        .nav-link::after { content: ''; position: absolute; width: 0; height: 2px; bottom: -4px; left: 0; background-color: #69F0AE; transition: width 0.3s ease-in-out; }
        .nav-link:hover::after { width: 100%; }

        .auth-btn { margin-left: 10px; padding: 8px 25px; background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(5px); color: white; text-decoration: none; border-radius: 20px; font-weight: 600; box-shadow: 0 4px 6px rgba(0,0,0,0.1); transition: 0.3s; border: 1px solid rgba(255,255,255,0.2); }
        .auth-btn:hover { background: rgba(255, 255, 255, 0.3); transform: translateY(-2px); box-shadow: 0 6px 12px rgba(0,0,0,0.2); }
        
        .logout-btn { padding: 6px 20px; background: transparent; border: 1px solid rgba(255, 171, 145, 0.6); color: #FFAB91; border-radius: 20px; cursor: pointer; transition: 0.3s; font-size: 13px; }
        .logout-btn:hover { background: rgba(255, 171, 145, 0.1); color: white; border-color: white; }
        .glass-btn { padding: 5px 15px; border-radius: 15px; background: rgba(0,0,0,0.2); }
      `}</style>

    </div>
  )
}

// --- SOL MENÜ İKONLARI VE LAYOUT ---
const exerciseIcons = {
  "bas-boyun": "💆",
  "kol-omuz": "💪",
  "bel-omurga": "🦴",
  "bacak-diz": "🦵",
  "ayak-bilek": "🦶"
};

function DashboardLayout() {
  const location = useLocation();

  return (
    <div style={{ display: 'flex', flex: 1, height: 'calc(100vh - 80px)' }}> 
      
      {/* SIDEBAR */}
      <aside style={{ width: '280px', background: '#fff', borderRight: '1px solid #E0F2F1', padding: '25px', display: 'flex', flexDirection: 'column', boxShadow: '2px 0 10px rgba(0,0,0,0.02)', zIndex: 5 }}>
        
        <h3 style={{ color: '#004D40', borderBottom: '2px solid #B2DFDB', paddingBottom: '15px', marginBottom: '25px', fontSize: '18px', fontWeight: '800', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '22px' }}>🩺</span> Vücut Bölgeleri
        </h3>
        
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {Object.entries(exerciseList).map(([key, value]) => {
            const isActive = location.pathname.includes(key);
            return (
              <li key={key}>
                <Link to={`/dashboard/egzersiz/${key}`} className={`menu-item ${isActive ? 'active' : ''}`}>
                  <span className="icon-box">{exerciseIcons[key] || '•'}</span>
                  <span style={{ fontWeight: isActive ? '700' : '500' }}>{value.title}</span>
                  <span className="arrow">›</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div style={{ marginTop: 'auto', padding: '15px', background: '#E0F2F1', borderRadius: '15px', textAlign: 'center', fontSize: '12px', color: '#00695C' }}>
          <div style={{ fontSize: '20px', marginBottom: '5px' }}>🛡️</div>
          <strong>Sağlığın Güvende</strong>
          <p style={{ margin: '5px 0 0 0', opacity: 0.8 }}>AI sistemimiz duruşunu sürekli analiz ediyor.</p>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, background: '#FAFAFA', overflowY: 'auto' }}>
        <Outlet />
      </main>

      {/* SIDEBAR CSS */}
      <style>{`
        .menu-item { display: flex; align-items: center; padding: 12px 15px; border-radius: 12px; text-decoration: none; color: #546E7A; background: transparent; transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); border: 1px solid transparent; position: relative; overflow: hidden; }
        .icon-box { width: 35px; height: 35px; background: #ECEFF1; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px; margin-right: 15px; transition: 0.3s; }
        .menu-item:hover { background: #E0F2F1; color: #00695C; transform: translateX(8px); box-shadow: 0 4px 12px rgba(0, 105, 92, 0.15); border-color: #B2DFDB; }
        .menu-item:hover .icon-box { background: #fff; transform: scale(1.1); }
        .menu-item.active { background: linear-gradient(135deg, #00695C, #4DB6AC); color: white; box-shadow: 0 5px 15px rgba(0, 105, 92, 0.3); transform: translateX(5px); }
        .menu-item.active .icon-box { background: rgba(255,255,255,0.2); color: white; }
        .arrow { margin-left: auto; opacity: 0; transform: translateX(-10px); transition: 0.3s; font-size: 18px; font-weight: bold; }
        .menu-item:hover .arrow, .menu-item.active .arrow { opacity: 1; transform: translateX(0); }
      `}</style>
    </div>
  )
}

export default AppWrapper