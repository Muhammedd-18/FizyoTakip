import React from 'react'

export default function Exercise() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Egzersiz Ekranı</h2>
      
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        
        {/* SOL TARAFTA VİDEO ALANI OLACAK */}
        <div style={{ flex: 1, border: '3px solid black', height: '400px', background: '#000', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          KAMERA GÖRÜNTÜSÜ BURAYA GELECEK
        </div>

        {/* SAĞ TARAFTA BİLGİ KUTULARI */}
        <div style={{ width: '300px' }}>
          <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px', background: '#e0ffe0' }}>
            <h4>1. Seviye</h4>
            <p>Başlangıç Pozisyonu</p>
          </div>
          
          <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
            <h4>2. Seviye</h4>
            <p>25 Derece Sağa Yatır</p>
          </div>

          <div style={{ border: '2px solid blue', padding: '20px', textAlign: 'center', fontSize: '24px', fontWeight: 'bold' }}>
            SAYAÇ: 0
          </div>
        </div>

      </div>
    </div>
  )
}