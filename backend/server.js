const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const Message = require('./models/Message'); 
const Progress = require('./models/Progress');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 5000;

// İzinler
// Frontend (React) 
app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true
}));

app.use(express.json());

// Veritabanı Bağlantısı
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Veritabanına Bağlandı!"))
  .catch((err) => console.error("❌ Veritabanı Bağlantı Hatası:", err));

// --- API ROTALARI ---

// 1. KAYIT OL (Register)
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Bu mail adresi zaten var mı?
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Bu e-posta adresi zaten kayıtlı!" });
    }

    // Yeni kullanıcı oluştur
    const newUser = new User({ name, email, password });
    await newUser.save();

    res.status(201).json({ message: "Kayıt başarılı! Giriş yapabilirsiniz." });
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası oluştu." });
  }
});

// 2. GİRİŞ YAP (Login)
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Kullanıcıyı bul
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Kullanıcı bulunamadı!" });
    }

    // Şifre doğru mu?
    if (password !== user.password) {
      return res.status(400).json({ error: "Hatalı şifre!" });
    }

    // Başarılı!
    res.json({ 
      message: "Giriş başarılı!", 
      user: { id: user._id, name: user.name, email: user.email } 
    });

  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası." });
  }
});

// 3. İLETİŞİM MESAJI GÖNDER
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    // Yeni mesaj oluştur ve kaydet
    const newMessage = new Message({ name, email, message });
    await newMessage.save();

    res.status(201).json({ success: true, message: "Mesajınız alındı!" });
  } catch (err) {
    res.status(500).json({ error: "Mesaj gönderilemedi." });
  }
});


// 4. EGZERSİZ BİTİNCE KAYDET
app.post('/api/progress', async (req, res) => {
  try {
    const { userId, bolge, seviye } = req.body;
    
    const newProgress = new Progress({ userId, bolge, seviye });
    await newProgress.save();

    res.status(201).json({ success: true, message: "Egzersiz kaydedildi!" });
  } catch (err) {
    res.status(500).json({ error: "Kaydedilemedi." });
  }
});

// 5. KULLANICININ YAPTIĞI EGZERSİZLERİ GETİR
app.get('/api/progress/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const progressList = await Progress.find({ userId });
    res.json(progressList);
  } catch (err) {
    res.status(500).json({ error: "Veri çekilemedi." });
  }
});


// --- ADMIN ÖZEL ROTALARI ---

// A1. TÜM KULLANICILARI GETİR
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }); 
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Kullanıcılar çekilemedi." });
  }
});

// A2. TÜM MESAJLARI GETİR
app.get('/api/messages', async (req, res) => {
  try {
    const messages = await Message.find().sort({ date: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Mesajlar çekilemedi." });
  }
});

// A3. TÜM EGZERSİZ GEÇMİŞİNİ GETİR
app.get('/api/all-progress', async (req, res) => {
  try {
    const logs = await Progress.find().sort({ date: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: "Loglar çekilemedi." });
  }
});


// Sunucuyu Başlat
app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
});