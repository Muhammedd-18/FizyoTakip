import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('users'); 
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [logs, setLogs] = useState([]);
  
  // AÇILIR MENÜ STATE
  const [showSiteMenu, setShowSiteMenu] = useState(false);

  const navigate = useNavigate();

  // Verileri Çek
  useEffect(() => {
    fetch('http://localhost:5000/api/users').then(res => res.json()).then(data => setUsers(data));
    fetch('http://localhost:5000/api/messages').then(res => res.json()).then(data => setMessages(data));
    fetch('http://localhost:5000/api/all-progress').then(res => res.json()).then(data => setLogs(data));
  }, []);

  const getUserName = (id) => {
    const user = users.find(u => u._id === id);
    return user ? user.name : 'Bilinmeyen Kullanıcı';
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    window.location.reload();
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: "'Segoe UI', sans-serif" }}>
      
      {/* SOL MENÜ */}
      <aside style={{ width: '250px', background: '#263238', color: 'white', display: 'flex', flexDirection: 'column' }}>
        
        <div style={{ padding: '20px', fontSize: '20px', fontWeight: 'bold', borderBottom: '1px solid #37474F', textAlign:'center', background:'#1c262b' }}>
          🛡️ Admin Paneli
        </div>
        
        <nav style={{ flex: 1, padding: '20px', display:'flex', flexDirection:'column', gap:'5px' }}>
          
          <small style={{color:'#78909C', fontWeight:'bold', marginBottom:'5px', display:'block'}}>YÖNETİM</small>
          <button style={activeTab === 'users' ? activeBtn : btnStyle} onClick={() => setActiveTab('users')}>👥 Kullanıcılar</button>
          <button style={activeTab === 'messages' ? activeBtn : btnStyle} onClick={() => setActiveTab('messages')}>📩 Mesajlar</button>
          <button style={activeTab === 'progress' ? activeBtn : btnStyle} onClick={() => setActiveTab('progress')}>📊 Egzersiz Logları</button>
          
          <div style={{height:'1px', background:'#37474F', margin:'15px 0'}}></div>

          {/* SİTEYE GİT (AÇILIR MENÜ) */}
          <div 
            onMouseEnter={() => setShowSiteMenu(true)} 
            onMouseLeave={() => setShowSiteMenu(false)} 
            style={{ cursor: 'pointer', paddingBottom:'10px' }} 
          >
            <div style={{ color:'#78909C', fontWeight:'bold', marginBottom:'5px', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'5px', borderRadius:'5px', background: showSiteMenu ? '#37474F' : 'transparent' }}>
              SİTEYE GİT {showSiteMenu ? '🔼' : '🔽'}
            </div>

            {showSiteMenu && (
              <div style={{ paddingLeft: '10px', display:'flex', flexDirection:'column', gap:'5px', animation: 'fadeIn 0.3s' }}>
                <button style={subBtnStyle} onClick={() => navigate('/')}>🏠 Ana Sayfa</button>
                <button style={subBtnStyle} onClick={() => navigate('/hizmetlerimiz')}>🛠 Hizmetlerimiz</button>
                <button style={subBtnStyle} onClick={() => navigate('/hakkimizda')}>ℹ️ Hakkımızda</button>
              </div>
            )}
          </div>

        </nav>

        <button onClick={handleLogout} style={{ padding: '15px', background: '#D32F2F', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
          Çıkış Yap
        </button>
      </aside>

      {/* SAĞ İÇERİK */}
      <main style={{ flex: 1, padding: '40px', background: '#ECEFF1', overflowY: 'auto' }}>
        
        <h2 style={{ color: '#263238', marginBottom: '20px' }}>
          {activeTab === 'users' ? 'Kayıtlı Kullanıcı Listesi' : 
           activeTab === 'messages' ? 'Gelen Kutusu' : 'Hareket Takip Kayıtları'}
        </h2>

        {/* TABLO 1: KULLANICILAR */}
        {activeTab === 'users' && (
          <table style={tableStyle}>
            <thead>
              <tr style={{ background: '#00695C', color: 'white' }}>
                <th style={thStyle}>Ad Soyad</th>
                <th style={thStyle}>E-Posta</th>
                <th style={thStyle}>Kayıt Tarihi</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id} style={{ borderBottom: '1px solid #ddd', background: 'white' }}>
                  <td style={tdStyle}><strong>{user.name}</strong></td>
                  <td style={tdStyle}>{user.email}</td>
                  <td style={tdStyle}>{new Date(user.createdAt).toLocaleDateString('tr-TR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* TABLO 2: MESAJLAR */}
        {activeTab === 'messages' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {messages.map(msg => {
              
              // KONTROL: Bu mesajı atan kişinin maili, kayıtlı kullanıcılar listesinde var mı?
              const isRegistered = users.some(u => u.email === msg.email);

              return (
                <div key={msg._id} style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ fontWeight: 'bold', color: '#00695C', display:'flex', alignItems:'center', gap:'10px' }}>
                      {msg.name}
                      
                      {/* EĞER KAYITLI DEĞİLSE MİSAFİR ETİKETİ GÖSTER */}
                      {!isRegistered && (
                        <span style={{ fontSize:'11px', background:'#FFCCBC', color:'#D84315', padding:'2px 8px', borderRadius:'10px', border:'1px solid #FFAB91' }}>
                          Misafir
                        </span>
                      )}
                      {/* EĞER KAYITLIYSA ÜYE ETİKETİ GÖSTER  */}
                      {isRegistered && (
                         <span style={{ fontSize:'11px', background:'#C8E6C9', color:'#2E7D32', padding:'2px 8px', borderRadius:'10px', border:'1px solid #A5D6A7' }}>
                          Üye
                        </span>
                      )}

                    </span>
                    <span style={{ color: '#999', fontSize: '12px' }}>{new Date(msg.date).toLocaleDateString('tr-TR')}</span>
                  </div>
                  <div style={{ fontSize: '14px', color: '#555', marginBottom: '10px' }}>{msg.email}</div>
                  <div style={{ background: '#F1F8E9', padding: '10px', borderRadius: '5px', color: '#333' }}>
                    {msg.message}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TABLO 3: EGZERSİZ LOGLARI */}
        {activeTab === 'progress' && (
          <table style={tableStyle}>
            <thead>
              <tr style={{ background: '#E65100', color: 'white' }}>
                <th style={thStyle}>Kullanıcı</th>
                <th style={thStyle}>Bölge</th>
                <th style={thStyle}>Seviye</th>
                <th style={thStyle}>Tamamlanma Tarihi</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log._id} style={{ borderBottom: '1px solid #ddd', background: 'white' }}>
                  <td style={tdStyle}><strong>{getUserName(log.userId)}</strong></td>
                  <td style={tdStyle}>{log.bolge.toUpperCase()}</td>
                  <td style={tdStyle}>
                    <span style={{ padding: '5px 10px', borderRadius: '15px', background: '#E0F2F1', color: '#00695C', fontWeight: 'bold' }}>
                      Seviye {log.seviye}
                    </span>
                  </td>
                  <td style={tdStyle}>{new Date(log.date).toLocaleString('tr-TR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </main>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// Stiller
const btnStyle = {
  width: '100%', padding: '15px', textAlign: 'left', background: 'transparent', color: '#B0BEC5', border: 'none', cursor: 'pointer', fontSize: '16px', marginBottom: '5px'
};

const activeBtn = {
  ...btnStyle, background: '#37474F', color: 'white', borderLeft: '4px solid #4DB6AC'
};

const subBtnStyle = {
  width: '100%', padding: '10px', textAlign: 'left', background: '#455A64', color: '#ECEFF1', border: 'none', cursor: 'pointer', fontSize: '14px', borderRadius:'5px'
};

const tableStyle = {
  width: '100%', borderCollapse: 'collapse', boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
};

const thStyle = {
  padding: '15px', textAlign: 'left'
};

const tdStyle = {
  padding: '15px', color: '#444'
};