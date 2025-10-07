const Booking = require('../models/Booking');

const createBooking = async (req, res) => {
  const {
    pickupAddress,
    dropoffAddress,
    date,
    pickupTime,
    returnTrip,
    returnTime,
  } = req.body;

  const booking = await Booking.create({
    patient: req.user._id,
    pickupAddress,
    dropoffAddress,
    date,
    pickupTime,
    returnTrip,
    returnTime,
  });

  res.status(201).json(booking);
};

const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ patient: req.user._id });
  res.status(200).json(bookings);
};

module.exports = { createBooking, getMyBookings };
