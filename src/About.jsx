import React from 'react';

export default function About() {
  
  // DOKTOR VERİLERİ
  const doctors = [
    {
      id: 1,
      name: "Prof. Dr. Ahmet Yılmaz",
      title: "Baş Fizyoterapist & Kurucu",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Hacettepe Üniversitesi Fizik Tedavi ve Rehabilitasyon bölümünden 1998 yılında mezun oldu. Sporcu sağlığı üzerine ABD'de 5 yıl çalıştıktan sonra Türkiye'ye dönerek FizyoTakip sistemini kurdu. Özellikle omurga sağlığı ve postür bozuklukları konusunda 20'den fazla makalesi bulunmaktadır."
    },
    {
      id: 2,
      name: "Uzm. Fzt. Zeynep Kaya",
      title: "Nörolojik Rehabilitasyon Uzmanı",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "İstanbul Üniversitesi mezunu olan Kaya, felç (inme) sonrası rehabilitasyon ve MS hastaları üzerine uzmanlaşmıştır. Yapay zeka destekli tedavi yöntemlerini klinik çalışmalarında aktif olarak kullanmaktadır. Hastalarına yaklaşımı ve enerjisiyle tanınır."
    },
    {
      id: 3,
      name: "Dr. Mehmet Demir",
      title: "Ortopedik Cerrah & Danışman",
      img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Cerrahpaşa Tıp Fakültesi mezunudur. Diz ve omuz cerrahisi sonrası fizik tedavi süreçlerinin dijitalleşmesi üzerine çalışmalar yürütmektedir. FizyoTakip projesinin tıbbi danışmanlığını yapmakta ve egzersiz algoritmalarını denetlemektedir."
    },
    {
      id: 4,
      name: "Fzt. Elif Şahin",
      title: "Pediatrik Rehabilitasyon",
      img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Marmara Üniversitesi mezunu. Çocuklarda duruş bozuklukları (skolyoz) ve gelişimsel problemler üzerine odaklanmıştır. Teknoloji ile oyunlaştırılmış egzersizlerin çocuklar üzerindeki pozitif etkilerini araştırmaktadır."
    }
  ];

  return (
    <div style={{ padding: '40px', background: '#F5F5F5', minHeight: 'calc(100vh - 80px)', fontFamily: "'Segoe UI', sans-serif" }}>
      
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* --- ÜST BİLGİ KISMI --- */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ color: '#00695C', fontSize: '36px', marginBottom: '20px' }}>Biz Kimiz?</h1>
          <p style={{ fontSize: '18px', color: '#546E7A', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto' }}>
            FizyoTakip, geleneksel fizik tedavi yöntemlerini <strong>Yapay Zeka</strong> teknolojisiyle birleştiren yeni nesil bir sağlık platformudur. 
            Amacımız, hastaların kliniğe gitme zorunluluğunu azaltarak, ev konforunda profesyonel ve denetlenebilir bir iyileşme süreci sunmaktır.
          </p>
        </div>

        {/* --- MİSYON & VİZYON KARTLARI --- */}
        <div style={{ display: 'flex', gap: '30px', marginBottom: '60px', flexWrap: 'wrap' }}>
          <div style={missionCardStyle}>
            <div style={{ fontSize: '40px', marginBottom: '10px' }}>🚀</div>
            <h3 style={{ color: '#004D40' }}>Misyonumuz</h3>
            <p style={{ color: '#666' }}>Herkesin kaliteli fizik tedavi hizmetine, mekan bağımsız ve uygun maliyetle ulaşabilmesini sağlamak.</p>
          </div>
          <div style={missionCardStyle}>
            <div style={{ fontSize: '40px', marginBottom: '10px' }}>👁️</div>
            <h3 style={{ color: '#004D40' }}>Vizyonumuz</h3>
            <p style={{ color: '#666' }}>Görüntü işleme teknolojilerini sağlık sektörüne entegre ederek Türkiye'nin lider dijital rehabilitasyon merkezi olmak.</p>
          </div>
        </div>

        {/* --- UZMAN KADROMUZ (DOKTORLAR) --- */}
        <h2 style={{ color: '#263238', textAlign: 'center', marginBottom: '40px', fontSize: '28px', borderBottom:'2px solid #E0F2F1', paddingBottom:'10px', display:'inline-block' }}>
          Uzman Kadromuz
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
          {doctors.map(doc => (
            <div key={doc.id} style={doctorCardStyle} className="doctor-card">
              
              {/* Resim Alanı */}
              <div style={{ width: '120px', height: '120px', margin: '0 auto 15px auto', borderRadius: '50%', overflow: 'hidden', border: '4px solid #E0F2F1' }}>
                <img src={doc.img} alt={doc.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              
              {/* İsim ve Unvan */}
              <h3 style={{ color: '#00695C', margin: '0 0 5px 0', fontSize: '18px' }}>{doc.name}</h3>
              <span style={{ display: 'block', color: '#FF7043', fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '15px' }}>
                {doc.title}
              </span>

              {/* Biyografi */}
              <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5', margin: 0 }}>
                {doc.bio}
              </p>

            </div>
          ))}
        </div>

      </div>

      {/* Hover Efekti için CSS */}
      <style>{`
        .doctor-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .doctor-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
        }
      `}</style>

    </div>
  );
}

// --- STİLLER ---
const missionCardStyle = {
  flex: 1,
  minWidth: '280px',
  background: 'white',
  padding: '30px',
  borderRadius: '15px',
  boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
  textAlign: 'center',
  border: '1px solid #ECEFF1'
};

const doctorCardStyle = {
  background: 'white',
  padding: '30px',
  borderRadius: '15px',
  boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
  textAlign: 'center',
  border: '1px solid #ECEFF1',
  position: 'relative'
};

const socialIconStyle = {
  fontSize: '10px',
  color: '#90A4AE',
  border: '1px solid #CFD8DC',
  padding: '5px 8px',
  borderRadius: '5px',
  cursor: 'pointer',
  fontWeight: 'bold'
};