const express = require('express');
const router = express.Router();
const controller = require('../controllers/sensor.controller');
const validate = require('../middlewares/validateRequest.middleware');
const { createSensor, updateSensor } = require('../validators/sensor.validator');
const validateObjectId = require('../middlewares/validateObjectId.middleware');

router.get('/', controller.getAll);
router.get('/:id', validateObjectId('id'), controller.getById);
router.post('/', validate(createSensor), controller.create);
router.put('/:id', validateObjectId('id'), validate(updateSensor), controller.update);
router.delete('/:id', validateObjectId('id'), controller.remove);

module.exports = router;
