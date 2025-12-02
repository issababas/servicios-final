const mongoose = require('mongoose');

const DeviceSchema = new mongoose.Schema({
  serialNumber: { type: String, required: true, unique: true, trim: true },
  model: { type: String },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  zoneId: { type: mongoose.Schema.Types.ObjectId, ref: 'Zone' },
  installedAt: { type: Date },
  status: { type: String, enum: ['active','maintenance','offline'], default: 'active' },
  sensors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Sensor' }]
}, { timestamps: true });

module.exports = mongoose.model('Device', DeviceSchema);
