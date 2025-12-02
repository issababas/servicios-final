const express = require('express');
const router = express.Router();
const controller = require('../controllers/device.controller');
const validate = require('../middlewares/validateRequest.middleware');
const { createDevice, updateDevice } = require('../validators/device.validator');
const validateObjectId = require('../middlewares/validateObjectId.middleware');

/**
 * @swagger
 * components:
 *   schemas:
 *     Device:
 *       type: object
 *       required:
 *         - name
 *         - type
 *         - zone
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the device
 *         name:
 *           type: string
 *           description: The name of the device
 *         type:
 *           type: string
 *           description: The type of the device
 *         zone:
 *           type: string
 *           description: The zone id where the device is located
 *         status:
 *           type: string
 *           description: The status of the device
 *       example:
 *         name: Sensor-01
 *         type: Temperature Sensor
 *         zone: 60d0fe4f5311236168a109ca
 *         status: active
 */

/**
 * @swagger
 * tags:
 *   name: Devices
 *   description: The devices managing API
 */

/**
 * @swagger
 * /api/devices:
 *   get:
 *     summary: Returns the list of all the devices
 *     tags: [Devices]
 *     responses:
 *       200:
 *         description: The list of the devices
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Device'
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/devices/{id}:
 *   get:
 *     summary: Get the device by id
 *     tags: [Devices]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The device id
 *     responses:
 *       200:
 *         description: The device description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Device'
 *       404:
 *         description: The device was not found
 */
router.get('/:id', validateObjectId('id'), controller.getById);

/**
 * @swagger
 * /api/devices:
 *   post:
 *     summary: Create a new device
 *     tags: [Devices]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Device'
 *     responses:
 *       201:
 *         description: The device was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Device'
 *       500:
 *         description: Some server error
 */
router.post('/', validate(createDevice), controller.create);

/**
 * @swagger
 * /api/devices/{id}:
 *   put:
 *     summary: Update the device by the id
 *     tags: [Devices]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The device id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Device'
 *     responses:
 *       200:
 *         description: The device was updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Device'
 *       404:
 *         description: The device was not found
 *       500:
 *         description: Some server error
 */
router.put('/:id', validateObjectId('id'), validate(updateDevice), controller.update);

/**
 * @swagger
 * /api/devices/{id}:
 *   delete:
 *     summary: Remove the device by id
 *     tags: [Devices]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The device id
 *     responses:
 *       200:
 *         description: The device was deleted
 *       404:
 *         description: The device was not found
 */
router.delete('/:id', validateObjectId('id'), controller.remove);

module.exports = router;
