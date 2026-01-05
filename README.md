# 🏥 FizyoTakip - Yapay Zeka Destekli Fizik Tedavi Asistanı

![Project Status](https://img.shields.io/badge/Status-Completed-success)
![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue)

**FizyoTakip**, hastaların ev ortamında fizik tedavi egzersizlerini doğru formda yapabilmelerini sağlayan, yapay zeka destekli web tabanlı bir sağlık platformudur.

Bu proje, **İstanbul Topkapı Üniversitesi Mühendislik Fakültesi** Final Projesi kapsamında geliştirilmiştir.

## Projenin Amacı
Geleneksel fizik tedavi süreçlerindeki "hareketin yanlış yapılması" veya "takibinin zor olması" sorununu çözmek amacıyla geliştirilmiştir. Kullanıcının web kamerası üzerinden iskelet sistemi taranır, eklem açıları hesaplanır ve anlık geri bildirim verilir.

## Temel Özellikler

- **🧠 Yapay Zeka Analizi:** Google MediaPipe Pose ile vücut üzerindeki 33 kritik nokta anlık olarak takip edilir.
- **📐 Gerçek Zamanlı Açı Hesabı:** Omuz, dirsek ve kalça açıları trigonometrik formüllerle hesaplanarak hareketin doğruluğu ölçülür.
- **⚡ Anlık Geri Bildirim:** Kullanıcıya "Kolunu daha kaldır", "Harika", "Bekle" gibi canlı uyarılar verilir.
- **🎥 Eğitim Videoları:** Yapay zeka ile üretilmiş profesyonel egzersiz videoları kullanıcıya rehberlik eder.
- **📊 Gelişim Takibi (Dashboard):** Tamamlanan setler ve ilerleme yüzdesi MongoDB veritabanında saklanır.
- **🔐 Güvenli Altyapı:** Kullanıcı kayıt ve giriş işlemleri.

## 🛠 Kullanılan Teknolojiler

Bu proje **MERN Stack** mimarisi ile geliştirilmiştir:

- **Frontend:** React.js, Vite, HTML5 Canvas
- **Yapay Zeka:** Google MediaPipe Pose
- **Backend:** Node.js, Express.js
- **Veritabanı:** MongoDB, Mongoose
- **Stil:** CSS3 (Modern Responsive UI)

## Kurulum ve Çalıştırma

Projeyi kendi bilgisayarınızda çalıştırmak için:

1.  **Depoyu İndirin:**
    ```bash
    git clone [https://github.com/KULLANICI_ADIN/FizyoTakip.git](https://github.com/Muhammedd-18/FizyoTakip.git)
    cd FizyoTakip
    ```

2.  **Gerekli Paketleri Yükleyin:**
    ```bash
    npm install
    ```

3.  **Projeyi Başlatın:**
    ```bash
    npm run dev
    ```

4.  **Tarayıcıda Açın:**
    `http://localhost:5173` adresine gidin.

---

### Geliştirici
Muhammed Nuri Çelik
İstanbul Topkapı Üniversitesi - Final Projesi 2026