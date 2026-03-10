const mongoose = require('mongoose');

const ListingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  purpose: {
    type: String,
    enum: ['rent', 'sale'],
    required: [true, 'Purpose is required']
  },
  propertyType: {
    type: String,
    enum: ['Apartment', 'House / Villa', 'Plot', 'Commercial', 'PG / Hostel'],
    required: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required']
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true
  },
  locality: {
    type: String,
    trim: true
  },
  bedrooms: {
    type: String,
    default: 'N/A'
  },
  area: {
    type: Number
  },
  phone: {
    type: String,
    required: [true, 'Phone is required']
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  ownerName: {
    type: String
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Listing', ListingSchema);
