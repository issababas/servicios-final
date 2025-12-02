const express = require('express');
const router = express.Router();
const controller = require('../controllers/reading.controller');
const validate = require('../middlewares/validateRequest.middleware');
const { createReading, updateReading } = require('../validators/reading.validator');
const validateObjectId = require('../middlewares/validateObjectId.middleware');

/**
 * @swagger
 * components:
 *   schemas:
 *     Reading:
 *       type: object
 *       required:
 *         - sensor
 *         - value
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the reading
 *         sensor:
 *           type: string
 *           description: The sensor id
 *         value:
 *           type: number
 *           description: The value of the reading
 *         timestamp:
 *           type: string
 *           format: date-time
 *           description: The timestamp of the reading
 *       example:
 *         sensor: 60d0fe4f5311236168a109ca
 *         value: 25.5
 *         timestamp: 2023-10-01T12:00:00Z
 */

/**
 * @swagger
 * tags:
 *   name: Readings
 *   description: The readings managing API
 */

/**
 * @swagger
 * /api/readings:
 *   get:
 *     summary: Returns the list of all the readings
 *     tags: [Readings]
 *     responses:
 *       200:
 *         description: The list of the readings
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reading'
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/readings/{id}:
 *   get:
 *     summary: Get the reading by id
 *     tags: [Readings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The reading id
 *     responses:
 *       200:
 *         description: The reading description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reading'
 *       404:
 *         description: The reading was not found
 */
router.get('/:id', validateObjectId('id'), controller.getById);

/**
 * @swagger
 * /api/readings:
 *   post:
 *     summary: Create a new reading
 *     tags: [Readings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Reading'
 *     responses:
 *       201:
 *         description: The reading was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reading'
 *       500:
 *         description: Some server error
 */
router.post('/', validate(createReading), controller.create);

/**
 * @swagger
 * /api/readings/{id}:
 *   put:
 *     summary: Update the reading by the id
 *     tags: [Readings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The reading id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Reading'
 *     responses:
 *       200:
 *         description: The reading was updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reading'
 *       404:
 *         description: The reading was not found
 *       500:
 *         description: Some server error
 */
router.put('/:id', validateObjectId('id'), validate(updateReading), controller.update);

/**
 * @swagger
 * /api/readings/{id}:
 *   delete:
 *     summary: Remove the reading by id
 *     tags: [Readings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The reading id
 *     responses:
 *       200:
 *         description: The reading was deleted
 *       404:
 *         description: The reading was not found
 */
router.delete('/:id', validateObjectId('id'), controller.remove);

module.exports = router;
