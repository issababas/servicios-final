const Zone = require('../models/zone.model');
const Device = require('../models/device.model');

const getAll = () => Zone.find();
const getById = (id) => Zone.findById(id);

const create = async (payload) => {
  const z = new Zone(payload); await z.save(); return z;
};

const update = async (id, payload) => {
  const updated = await Zone.findByIdAndUpdate(id, payload, { new: true });
  if (!updated) throw { status: 404, message: 'Zone not found' };
  return updated;
};

const remove = async (id) => {
  const device = await Device.findOne({ zoneId: id });
  if (device) throw { status: 400, message: 'Cannot delete zone in use by devices' };
  const deleted = await Zone.findByIdAndDelete(id);
  if (!deleted) throw { status: 404, message: 'Zone not found' };
  return;
};

module.exports = { getAll, getById, create, update, remove };
