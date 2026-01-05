const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  name: { type: String, required: true },  // Kim attı?
  email: { type: String, required: true }, // Maili ne?
  message: { type: String, required: true }, // Ne dedi?
  date: { type: Date, default: Date.now }  // Ne zaman attı?
});

module.exports = mongoose.model('Message', MessageSchema);