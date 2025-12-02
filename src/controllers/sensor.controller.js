const sensorService = require('../services/sensor.service');

const getAll = async (req, res, next) => { try { res.json(await sensorService.getAll()); } catch (e) { next(e); } };
const getById = async (req, res, next) => { try { const s = await sensorService.getById(req.params.id); if (!s) return res.status(404).json({ message: 'Sensor not found' }); res.json(s);} catch (e) { next(e); } };
const create = async (req, res, next) => { try { res.status(201).json(await sensorService.create(req.body)); } catch (e) { next(e); } };
const update = async (req, res, next) => { try { res.json(await sensorService.update(req.params.id, req.body)); } catch (e) { next(e); } };
const remove = async (req, res, next) => { try { await sensorService.remove(req.params.id); res.status(204).send(); } catch (e) { next(e); } };

module.exports = { getAll, getById, create, update, remove };
