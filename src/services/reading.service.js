const Reading = require('../models/reading.model');
const Sensor = require('../models/sensor.model');

const getAll = () => Reading.find().populate('sensorId');
const getById = (id) => Reading.findById(id).populate('sensorId');

const create = async (payload) => {
  const sensor = await Sensor.findById(payload.sensorId);
  if (!sensor) throw { status: 400, message: 'sensorId does not exist' };
  const r = new Reading(payload);
  await r.save();
  return r;
};

const update = async (id, payload) => {
  if (payload.sensorId) {
    const sensor = await Sensor.findById(payload.sensorId);
    if (!sensor) throw { status: 400, message: 'sensorId does not exist' };
  }
  const updated = await Reading.findByIdAndUpdate(id, payload, { new: true });
  if (!updated) throw { status: 404, message: 'Reading not found' };
  return updated;
};

const remove = async (id) => {
  const deleted = await Reading.findByIdAndDelete(id);
  if (!deleted) throw { status: 404, message: 'Reading not found' };
  return;
};

module.exports = { getAll, getById, create, update, remove };
