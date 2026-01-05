import React, { useState, useEffect } from 'react';

export default function Contact() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  // Giriş yapan kullanıcıyı algıla
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setFormData({ name: parsedUser.name, email: parsedUser.email, message: '' });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Gönderiliyor...');

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('✅ Mesajınız başarıyla iletildi!');
        setFormData({ ...formData, message: '' });
      } else {
        setStatus('❌ Bir hata oluştu.');
      }
    } catch (error) {
      setStatus('❌ Sunucuya bağlanılamadı.');
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Segoe UI', sans-serif" }}>
      
      {/* BAŞLIK */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#00695C', fontSize: '36px', marginBottom: '10px' }}>İletişim</h1>
        <p style={{ color: '#666', fontSize: '18px' }}>Sorularınız için bizimle iletişime geçin.</p>
      </div>

      {/* ÜST KISIM: FORM (SOL) ve BİLGİLER (SAĞ) */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '40px' }}>
        
        {/* SOL: İLETİŞİM FORMU */}
        <div style={{ flex: 2, minWidth: '300px', background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', border: '1px solid #E0F2F1' }}>
          <h3 style={{ color: '#004D40', borderBottom: '2px solid #B2DFDB', paddingBottom: '15px', marginBottom: '20px' }}>Bize Yazın</h3>
          

          {user && (
            <div style={{ marginBottom: '20px', padding: '10px', background: '#E0F2F1', color: '#00695C', borderRadius: '8px', fontSize: '14px', borderLeft: '4px solid #00695C' }}>
              👋 Merhaba <strong>{user.name}</strong>, mesajınızı iletebilirsiniz.
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {!user && (
              <div style={{ display: 'flex', gap: '15px' }}>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required style={inputStyle} placeholder="Adınız Soyadınız" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} placeholder="E-Posta Adresiniz" />
              </div>
            )}
            <textarea name="message" value={formData.message} onChange={handleChange} required rows="6" style={{ ...inputStyle, resize: 'vertical' }} placeholder="Mesajınız..."></textarea>
            <button type="submit" style={buttonStyle}>Gönder </button>
            {status && <div style={{ marginTop: '10px', color: status.includes('✅') ? 'green' : 'red', fontWeight: 'bold', textAlign:'center' }}>{status}</div>}
          </form>
        </div>

        {/* SAĞ: İLETİŞİM BİLGİLERİ */}
        <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={infoBoxStyle}>
            <div style={{ fontSize: '24px' }}>📍</div>
            <div>
              <strong style={{ color: '#004D40' }}>Adres</strong>
              <div style={{ color: '#666', fontSize: '14px', marginTop: '5px' }}>
                İstanbul Topkapı Üniversitesi<br/>Altunizade Yerleşkesi<br/>Üsküdar / İstanbul
              </div>
            </div>
          </div>

          <div style={infoBoxStyle}>
            <div style={{ fontSize: '24px' }}>📧</div>
            <div>
              <strong style={{ color: '#004D40' }}>E-Posta</strong>
              <div style={{ color: '#666', fontSize: '14px', marginTop: '5px' }}>
                destek@fizyotakip.com
              </div>
            </div>
          </div>

          <div style={infoBoxStyle}>
            <div style={{ fontSize: '24px' }}>📞</div>
            <div>
              <strong style={{ color: '#004D40' }}>Telefon</strong>
              <div style={{ color: '#666', fontSize: '14px', marginTop: '5px' }}>
                0541 391 77 85
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* ALT KISIM: HARİTA (KIRMIZI PİMLİ) */}
      <div style={{ width: '100%', height: '400px', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 5px 15px rgba(0,0,0,0.1)', border: '4px solid white' }}>
        <iframe 
          title="Topkapı Altunizade Harita"
          src="https://maps.google.com/maps?q=İstanbul+Topkapı+Üniversitesi+Altunizade+Yerleşkesi&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

    </div>
  )
}

// STİLLER
const inputStyle = {
  width: '100%',
  padding: '12px',
  borderRadius: '8px',
  border: '1px solid #ddd',
  fontSize: '14px',
  outline: 'none',
  background: '#FAFAFA',
  boxSizing: 'border-box'
};

const buttonStyle = {
  background: '#00695C',
  color: 'white',
  padding: '12px',
  border: 'none',
  borderRadius: '8px',
  fontSize: '16px',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: '0.3s',
  marginTop: '10px'
};

const infoBoxStyle = {
  background: 'white',
  padding: '20px',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
  boxShadow: '0 3px 10px rgba(0,0,0,0.03)',
  border: '1px solid #E0F2F1'
};