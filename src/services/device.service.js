const Device = require('../models/device.model');
const User = require('../models/user.model');
const Zone = require('../models/zone.model');
const Sensor = require('../models/sensor.model');

const getAll = () => Device.find().populate('ownerId zoneId sensors');
const getById = (id) => Device.findById(id).populate('ownerId zoneId sensors');

const create = async (payload) => {
  const owner = await User.findById(payload.ownerId);
  if (!owner) throw { status: 400, message: 'ownerId does not exist' };
  if (payload.zoneId) {
    const zone = await Zone.findById(payload.zoneId);
    if (!zone) throw { status: 400, message: 'zoneId does not exist' };
  }
  const exists = await Device.findOne({ serialNumber: payload.serialNumber });
  if (exists) throw { status: 409, message: 'serialNumber already exists' };
  const d = new Device(payload);
  await d.save();
  return d;
};

const update = async (id, payload) => {
  if (payload.ownerId) {
    const owner = await User.findById(payload.ownerId);
    if (!owner) throw { status: 400, message: 'ownerId does not exist' };
  }
  if (payload.zoneId) {
    const zone = await Zone.findById(payload.zoneId);
    if (!zone) throw { status: 400, message: 'zoneId does not exist' };
  }
  const updated = await Device.findByIdAndUpdate(id, payload, { new: true });
  if (!updated) throw { status: 404, message: 'Device not found' };
  return updated;
};

const remove = async (id) => {
  const sensor = await Sensor.findOne({ deviceId: id });
  if (sensor) throw { status: 400, message: 'Cannot delete device with sensors assigned' };
  const deleted = await Device.findByIdAndDelete(id);
  if (!deleted) throw { status: 404, message: 'Device not found' };
  return;
};

module.exports = { getAll, getById, create, update, remove };
