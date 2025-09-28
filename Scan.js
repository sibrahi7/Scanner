const mongoose = require('mongoose');

const ScanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
  priceAtScan: Number,
  carbonAtScan: Number,
  note: String,
  source: { type: String, enum: ['snapar', 'manual', 'fetchai'], default: 'snapar' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Scan', ScanSchema);
