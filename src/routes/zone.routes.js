const express = require('express');
const router = express.Router();
const controller = require('../controllers/zone.controller');
const validate = require('../middlewares/validateRequest.middleware');
const { createZone, updateZone } = require('../validators/zone.validator');
const validateObjectId = require('../middlewares/validateObjectId.middleware');

router.get('/', controller.getAll);
router.get('/:id', validateObjectId('id'), controller.getById);
router.post('/', validate(createZone), controller.create);
router.put('/:id', validateObjectId('id'), validate(updateZone), controller.update);
router.delete('/:id', validateObjectId('id'), controller.remove);

module.exports = router;
