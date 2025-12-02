const User = require('../models/user.model');
const Device = require('../models/device.model');

const getAll = () => User.find().select('-password');
const getById = (id) => User.findById(id).select('-password');

const create = async (payload) => {
  const existing = await User.findOne({ email: payload.email });
  if (existing) throw { status: 409, message: 'Email already in use' };
  const user = new User(payload);
  await user.save();
  const obj = user.toObject(); delete obj.password;
  return obj;
};

const update = async (id, payload) => {
  if (payload.email) {
    const other = await User.findOne({ email: payload.email, _id: { $ne: id } });
    if (other) throw { status: 409, message: 'Email already in use' };
  }
  const updated = await User.findByIdAndUpdate(id, payload, { new: true });
  if (!updated) throw { status: 404, message: 'User not found' };
  const obj = updated.toObject(); delete obj.password;
  return obj;
};

const remove = async (id) => {
  const device = await Device.findOne({ ownerId: id });
  if (device) throw { status: 400, message: 'Cannot delete user with devices assigned' };
  const deleted = await User.findByIdAndDelete(id);
  if (!deleted) throw { status: 404, message: 'User not found' };
  return;
};

module.exports = { getAll, getById, create, update, remove };
