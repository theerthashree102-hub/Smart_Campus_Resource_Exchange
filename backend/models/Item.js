const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 1000 },
  category: {
    type: String,
    required: true,
    enum: ['Books', 'Electronics', 'Lab Equipment', 'Sports', 'Clothing', 'Other']
  },
  condition: { type: String, enum: ['New', 'Good', 'Fair'], default: 'Good' },
  exchangeType: { type: String, enum: ['Lend', 'Donate', 'Exchange'], default: 'Lend' },
  ownerName: { type: String, required: true, trim: true },
  contactEmail: { type: String, required: true, trim: true, lowercase: true },
  available: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
