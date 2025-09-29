const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema({
  petName: { type: String, required: true },
  ownerName: { type: String, required: true },
  startDate: { type: Date, required: true },
  message: { type: String },
  photos: [{ type: String }],
  theme: { type: String, default: "fofo" },
  musicUrl: { type: String },
  qrCodeUrl: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Pet', PetSchema);

