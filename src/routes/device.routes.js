const express = require('express');
const router = express.Router();
const controller = require('../controllers/device.controller');
const validate = require('../middlewares/validateRequest.middleware');
const { createDevice, updateDevice } = require('../validators/device.validator');
const validateObjectId = require('../middlewares/validateObjectId.middleware');

router.get('/', controller.getAll);
router.get('/:id', validateObjectId('id'), controller.getById);
router.post('/', validate(createDevice), controller.create);
router.put('/:id', validateObjectId('id'), validate(updateDevice), controller.update);
router.delete('/:id', validateObjectId('id'), controller.remove);

module.exports = router;
