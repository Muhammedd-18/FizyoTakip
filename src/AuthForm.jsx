import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AuthForm({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false); // Kayıt mı Giriş mi?
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Form verilerini güncelle
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Gönder Butonuna Basılınca
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    // Backend Adresi (Hangi kutuya gidecek?)
    const endpoint = isRegister ? '/api/register' : '/api/login';
    const apiUrl = `http://localhost:5000${endpoint}`;

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // BAŞARILI OLURSA
        if (isRegister) {
          setMessage('✅ Kayıt Başarılı! Şimdi giriş yapabilirsiniz.');
          setIsRegister(false); // Giriş ekranına döndür
          setFormData({ name: '', email: '', password: '' });
        } else {
          // Giriş Başarılıysa
          localStorage.setItem('user', JSON.stringify(data.user)); 
          onLoginSuccess(); // App.jsx'teki kilidi aç
          navigate('/dashboard'); // Panele yönlendir
        }
      } else {
        
        setError(data.error || 'Bir hata oluştu.');
      }
    } catch (err) {
      setError('Sunucuyla bağlantı kurulamadı. Backend açık mı?');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', fontFamily: "'Segoe UI', sans-serif" }}>
      
      <div style={{ 
        background: 'white', 
        padding: '40px', 
        borderRadius: '20px', 
        boxShadow: '0 10px 30px rgba(0, 105, 92, 0.15)', 
        width: '100%', 
        maxWidth: '400px',
        border: '1px solid #E0F2F1'
      }}>
        
        <h2 style={{ textAlign: 'center', color: '#00695C', marginBottom: '10px' }}>
          {isRegister ? 'Aramıza Katıl' : 'Hoş Geldiniz'}
        </h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px', fontSize:'14px' }}>
          {isRegister ? 'Sağlığınız için ilk adımı atın.' : 'Kaldığınız yerden devam edin.'}
        </p>

        {/* HATA veya BAŞARI MESAJLARI */}
        {error && <div style={{ background: '#FFCDD2', color: '#C62828', padding: '10px', borderRadius: '8px', marginBottom: '15px', fontSize: '14px', textAlign:'center' }}>{error}</div>}
        {message && <div style={{ background: '#C8E6C9', color: '#2E7D32', padding: '10px', borderRadius: '8px', marginBottom: '15px', fontSize: '14px', textAlign:'center' }}>{message}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          {/* Sadece Kayıt Olurken İsim Sor */}
          {isRegister && (
            <div>
              <label style={{ fontSize: '14px', fontWeight: '500', color: '#444' }}>Ad Soyad</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                placeholder="Örn: Ahmet Yılmaz"
                required
                style={inputStyle} 
              />
            </div>
          )}

          <div>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#444' }}>E-Posta</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              placeholder="ornek@email.com"
              required
              style={inputStyle} 
            />
          </div>

          <div>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#444' }}>Şifre</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password}
              onChange={handleChange}
              placeholder="******"
              required
              style={inputStyle} 
            />
          </div>

          <button 
            type="submit" 
            style={{ 
              marginTop: '10px', 
              background: '#00695C', 
              color: 'white', 
              padding: '14px', 
              border: 'none', 
              borderRadius: '10px', 
              fontSize: '16px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              transition: '0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = '#004D40'}
            onMouseOut={(e) => e.target.style.background = '#00695C'}
          >
            {isRegister ? 'Kayıt Ol' : 'Giriş Yap'}
          </button>
        </form>

        {/* Geçiş Linki */}
        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px', color: '#555' }}>
          {isRegister ? 'Zaten hesabınız var mı?' : 'Henüz hesabınız yok mu?'}
          <span 
            onClick={() => { setIsRegister(!isRegister); setError(''); setMessage(''); }}
            style={{ color: '#FF7043', fontWeight: 'bold', cursor: 'pointer', marginLeft: '5px' }}
          >
            {isRegister ? 'Giriş Yap' : 'Kayıt Ol'}
          </span>
        </div>

      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '12px',
  marginTop: '5px',
  border: '1px solid #ddd',
  borderRadius: '8px',
  fontSize: '15px',
  outline: 'none',
  boxSizing: 'border-box'
};