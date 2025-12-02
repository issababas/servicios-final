const express = require('express');
const router = express.Router();
const controller = require('../controllers/zone.controller');
const validate = require('../middlewares/validateRequest.middleware');
const { createZone, updateZone } = require('../validators/zone.validator');
const validateObjectId = require('../middlewares/validateObjectId.middleware');

/**
 * @swagger
 * components:
 *   schemas:
 *     Zone:
 *       type: object
 *       required:
 *         - name
 *         - location
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the zone
 *         name:
 *           type: string
 *           description: The name of the zone
 *         location:
 *           type: string
 *           description: The location of the zone
 *         description:
 *           type: string
 *           description: The description of the zone
 *       example:
 *         name: Downtown
 *         location: 40.7128° N, 74.0060° W
 *         description: Central business district
 */

/**
 * @swagger
 * tags:
 *   name: Zones
 *   description: The zones managing API
 */

/**
 * @swagger
 * /api/zones:
 *   get:
 *     summary: Returns the list of all the zones
 *     tags: [Zones]
 *     responses:
 *       200:
 *         description: The list of the zones
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Zone'
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/zones/{id}:
 *   get:
 *     summary: Get the zone by id
 *     tags: [Zones]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The zone id
 *     responses:
 *       200:
 *         description: The zone description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Zone'
 *       404:
 *         description: The zone was not found
 */
router.get('/:id', validateObjectId('id'), controller.getById);

/**
 * @swagger
 * /api/zones:
 *   post:
 *     summary: Create a new zone
 *     tags: [Zones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Zone'
 *     responses:
 *       201:
 *         description: The zone was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Zone'
 *       500:
 *         description: Some server error
 */
router.post('/', validate(createZone), controller.create);

/**
 * @swagger
 * /api/zones/{id}:
 *   put:
 *     summary: Update the zone by the id
 *     tags: [Zones]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The zone id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Zone'
 *     responses:
 *       200:
 *         description: The zone was updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Zone'
 *       404:
 *         description: The zone was not found
 *       500:
 *         description: Some server error
 */
router.put('/:id', validateObjectId('id'), validate(updateZone), controller.update);

/**
 * @swagger
 * /api/zones/{id}:
 *   delete:
 *     summary: Remove the zone by id
 *     tags: [Zones]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The zone id
 *     responses:
 *       200:
 *         description: The zone was deleted
 *       404:
 *         description: The zone was not found
 */
router.delete('/:id', validateObjectId('id'), controller.remove);

module.exports = router;
