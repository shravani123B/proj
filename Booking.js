// models/Booking.js
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  pickupAddress: String,
  dropoffAddress: String,
  serviceDate: String,
  serviceTime: String,
  emergencyContactName: String,
  emergencyContactPhone: String,
  fare: Number,
  distanceKm: Number,
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Rejected'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Booking', bookingSchema);
