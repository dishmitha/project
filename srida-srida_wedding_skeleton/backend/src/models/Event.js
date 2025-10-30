const mongoose = require('mongoose');

const guestSchema = new mongoose.Schema({
  name: String,
  email: String,
  rsvp: { type: String, enum: ['yes','no','maybe'], default: 'maybe' }
}, { _id: false });

const vendorSchema = new mongoose.Schema({
  name: String,
  service: String,
  contact: String
}, { _id: false });

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: Date,
  venue: String,
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  guests: [guestSchema],
  vendors: [vendorSchema],
  image: String,
  description: String
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
