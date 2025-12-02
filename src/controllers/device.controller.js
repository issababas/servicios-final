const deviceService = require('../services/device.service');

const getAll = async (req, res, next) => { try { res.json(await deviceService.getAll()); } catch (e) { next(e); } };
const getById = async (req, res, next) => { try { const d = await deviceService.getById(req.params.id); if (!d) return res.status(404).json({ message: 'Device not found' }); res.json(d);} catch (e) { next(e); } };
const create = async (req, res, next) => { try { res.status(201).json(await deviceService.create(req.body)); } catch (e) { next(e); } };
const update = async (req, res, next) => { try { res.json(await deviceService.update(req.params.id, req.body)); } catch (e) { next(e); } };
const remove = async (req, res, next) => { try { await deviceService.remove(req.params.id); res.status(204).send(); } catch (e) { next(e); } };

module.exports = { getAll, getById, create, update, remove };
