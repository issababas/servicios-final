const Joi = require('joi');

const createZone = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow('', null),
  isActive: Joi.boolean()
});
const updateZone = Joi.object({
  name: Joi.string(),
  description: Joi.string().allow('', null),
  isActive: Joi.boolean()
});
module.exports = { createZone, updateZone };
