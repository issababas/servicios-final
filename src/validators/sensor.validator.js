const Joi = require('joi');
const objectId = Joi.string().length(24).hex();

const locationSchema = Joi.object({
  type: Joi.string().valid('Point').required(),
  coordinates: Joi.array().length(2).items(Joi.number()).required()
});

const createSensor = Joi.object({
  type: Joi.string().valid('temperature','humidity','co2','noise').required(),
  unit: Joi.string().allow('', null),
  model: Joi.string().allow('', null),
  location: locationSchema.optional(),
  isActive: Joi.boolean(),
  deviceId: objectId.optional()
});

const updateSensor = Joi.object({
  type: Joi.string().valid('temperature','humidity','co2','noise'),
  unit: Joi.string().allow('', null),
  model: Joi.string().allow('', null),
  location: locationSchema.optional(),
  isActive: Joi.boolean(),
  deviceId: objectId.optional()
});

module.exports = { createSensor, updateSensor };
