const zoneService = require('../services/zone.service');

const getAll = async (req, res, next) => { try { res.json(await zoneService.getAll()); } catch (e) { next(e); } };
const getById = async (req, res, next) => { try { const z = await zoneService.getById(req.params.id); if (!z) return res.status(404).json({ message: 'Zone not found' }); res.json(z);} catch (e) { next(e); } };
const create = async (req, res, next) => { try { res.status(201).json(await zoneService.create(req.body)); } catch (e) { next(e); } };
const update = async (req, res, next) => { try { res.json(await zoneService.update(req.params.id, req.body)); } catch (e) { next(e); } };
const remove = async (req, res, next) => { try { await zoneService.remove(req.params.id); res.status(204).send(); } catch (e) { next(e); } };

module.exports = { getAll, getById, create, update, remove };
