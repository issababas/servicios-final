const Joi = require('joi');
const objectId = Joi.string().length(24).hex();

const createReading = Joi.object({
  sensorId: objectId.required(),
  time: Joi.date().optional(),
  value: Joi.number().required()
});

const updateReading = Joi.object({
  sensorId: objectId,
  time: Joi.date().optional(),
  value: Joi.number()
});

module.exports = { createReading, updateReading };
