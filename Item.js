const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  barcode: { type: String, index: true },
  name: { type: String, required: true },
  brand: { type: String },
  price: { type: Number, default: 0 },
  currency: { type: String, default: 'USD' },
  nutrition: {
    calories: Number,
    protein_g: Number,
    fat_g: Number,
    carbs_g: Number
  },
  carbonFootprintKg: { type: Number, default: 0 },
  packagingInfo: { type: String },
  imageUrl: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Item', ItemSchema);
