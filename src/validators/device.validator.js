const Joi = require('joi');
const objectId = Joi.string().length(24).hex();

const createDevice = Joi.object({
  serialNumber: Joi.string().required(),
  model: Joi.string().allow('', null),
  ownerId: objectId.required(),
  zoneId: objectId.optional(),
  installedAt: Joi.date().optional(),
  status: Joi.string().valid('active','maintenance','offline'),
  sensors: Joi.array().items(objectId)
});

const updateDevice = Joi.object({
  serialNumber: Joi.string(),
  model: Joi.string().allow('', null),
  ownerId: objectId,
  zoneId: objectId,
  installedAt: Joi.date().optional(),
  status: Joi.string().valid('active','maintenance','offline'),
  sensors: Joi.array().items(objectId)
});

module.exports = { createDevice, updateDevice };
