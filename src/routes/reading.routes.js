const express = require('express');
const router = express.Router();
const controller = require('../controllers/reading.controller');
const validate = require('../middlewares/validateRequest.middleware');
const { createReading, updateReading } = require('../validators/reading.validator');
const validateObjectId = require('../middlewares/validateObjectId.middleware');

router.get('/', controller.getAll);
router.get('/:id', validateObjectId('id'), controller.getById);
router.post('/', validate(createReading), controller.create);
router.put('/:id', validateObjectId('id'), validate(updateReading), controller.update);
router.delete('/:id', validateObjectId('id'), controller.remove);

module.exports = router;
