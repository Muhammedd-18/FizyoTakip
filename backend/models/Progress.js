const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  userId: { type: String, required: true },      // Kim yaptı? (Ahmet'in ID'si)
  bolge: { type: String, required: true },       // Hangi bölge? (boyun, omuz)
  seviye: { type: Number, required: true },      // Hangi seviye? (1, 2, 3)
  date: { type: Date, default: Date.now }        // Ne zaman yaptı?
});

module.exports = mongoose.model('Progress', ProgressSchema);