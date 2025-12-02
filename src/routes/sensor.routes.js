const express = require('express');
const router = express.Router();
const controller = require('../controllers/sensor.controller');
const validate = require('../middlewares/validateRequest.middleware');
const { createSensor, updateSensor } = require('../validators/sensor.validator');
const validateObjectId = require('../middlewares/validateObjectId.middleware');

/**
 * @swagger
 * components:
 *   schemas:
 *     Sensor:
 *       type: object
 *       required:
 *         - name
 *         - type
 *         - device
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the sensor
 *         name:
 *           type: string
 *           description: The name of the sensor
 *         type:
 *           type: string
 *           description: The type of the sensor
 *         device:
 *           type: string
 *           description: The device id where the sensor is attached
 *         unit:
 *           type: string
 *           description: The unit of measurement
 *       example:
 *         name: Temp Sensor 1
 *         type: Temperature
 *         device: 60d0fe4f5311236168a109ca
 *         unit: Celsius
 */

/**
 * @swagger
 * tags:
 *   name: Sensors
 *   description: The sensors managing API
 */

/**
 * @swagger
 * /api/sensors:
 *   get:
 *     summary: Returns the list of all the sensors
 *     tags: [Sensors]
 *     responses:
 *       200:
 *         description: The list of the sensors
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Sensor'
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/sensors/{id}:
 *   get:
 *     summary: Get the sensor by id
 *     tags: [Sensors]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The sensor id
 *     responses:
 *       200:
 *         description: The sensor description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Sensor'
 *       404:
 *         description: The sensor was not found
 */
router.get('/:id', validateObjectId('id'), controller.getById);

/**
 * @swagger
 * /api/sensors:
 *   post:
 *     summary: Create a new sensor
 *     tags: [Sensors]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Sensor'
 *     responses:
 *       201:
 *         description: The sensor was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Sensor'
 *       500:
 *         description: Some server error
 */
router.post('/', validate(createSensor), controller.create);

/**
 * @swagger
 * /api/sensors/{id}:
 *   put:
 *     summary: Update the sensor by the id
 *     tags: [Sensors]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The sensor id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Sensor'
 *     responses:
 *       200:
 *         description: The sensor was updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Sensor'
 *       404:
 *         description: The sensor was not found
 *       500:
 *         description: Some server error
 */
router.put('/:id', validateObjectId('id'), validate(updateSensor), controller.update);

/**
 * @swagger
 * /api/sensors/{id}:
 *   delete:
 *     summary: Remove the sensor by id
 *     tags: [Sensors]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The sensor id
 *     responses:
 *       200:
 *         description: The sensor was deleted
 *       404:
 *         description: The sensor was not found
 */
router.delete('/:id', validateObjectId('id'), controller.remove);

module.exports = router;
