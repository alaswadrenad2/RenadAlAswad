const mongoose = require('mongoose');

const ShopSchema = new mongoose.Schema({
  Art:   { type: String, required: true },
  Preis: { type: Number, required: true },
  Marke: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Shop', ShopSchema);
