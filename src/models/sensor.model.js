const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
  type: { type: String, enum: ['Point'], default: 'Point' },
  coordinates: { type: [Number] } // [lng, lat]
});

const SensorSchema = new mongoose.Schema({
  type: { type: String, enum: ['temperature','humidity','co2','noise'], required: true },
  unit: { type: String },
  model: { type: String },
  location: { type: LocationSchema },
  isActive: { type: Boolean, default: true },
  deviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Device' }
}, { timestamps: true });

SensorSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Sensor', SensorSchema);
