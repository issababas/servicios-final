const Sensor = require('../models/sensor.model');
const Device = require('../models/device.model');
const Reading = require('../models/reading.model');

const getAll = () => Sensor.find().populate('deviceId');
const getById = (id) => Sensor.findById(id).populate('deviceId');

const create = async (payload) => {
  if (payload.deviceId) {
    const device = await Device.findById(payload.deviceId);
    if (!device) throw { status: 400, message: 'deviceId does not exist' };
  }
  const s = new Sensor(payload);
  await s.save();
  if (payload.deviceId) {
    await Device.findByIdAndUpdate(payload.deviceId, { $push: { sensors: s._id } });
  }
  return s;
};

const update = async (id, payload) => {
  const sensor = await Sensor.findById(id);
  if (!sensor) throw { status: 404, message: 'Sensor not found' };

  if (payload.deviceId && String(payload.deviceId) !== String(sensor.deviceId)) {
    const newDevice = await Device.findById(payload.deviceId);
    if (!newDevice) throw { status: 400, message: 'deviceId does not exist' };
    if (sensor.deviceId) {
      await Device.findByIdAndUpdate(sensor.deviceId, { $pull: { sensors: sensor._id } });
    }
    await Device.findByIdAndUpdate(newDevice._id, { $addToSet: { sensors: sensor._id } });
  }

  const updated = await Sensor.findByIdAndUpdate(id, payload, { new: true });
  return updated;
};

const remove = async (id) => {
  const reading = await Reading.findOne({ sensorId: id });
  if (reading) throw { status: 400, message: 'Cannot delete sensor with readings' };

  const sensor = await Sensor.findById(id);
  if (!sensor) throw { status: 404, message: 'Sensor not found' };

  if (sensor.deviceId) {
    await Device.findByIdAndUpdate(sensor.deviceId, { $pull: { sensors: sensor._id } });
  }

  await Sensor.findByIdAndDelete(id);
  return;
};

module.exports = { getAll, getById, create, update, remove };
