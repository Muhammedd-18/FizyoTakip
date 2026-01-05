const mongoose = require('mongoose');

// Kullanıcının veritabanındaki şablonu
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },       // Ad Soyad
  email: { type: String, required: true, unique: true }, // E-Posta (Eşsiz olmalı)
  password: { type: String, required: true },   // Şifre
  createdAt: { type: Date, default: Date.now }  // Kayıt Tarihi (Otomatik)
});

module.exports = mongoose.model('User', UserSchema);