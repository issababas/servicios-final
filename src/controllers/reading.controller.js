const readingService = require('../services/reading.service');

const getAll = async (req, res, next) => { try { res.json(await readingService.getAll()); } catch (e) { next(e); } };
const getById = async (req, res, next) => { try { const r = await readingService.getById(req.params.id); if (!r) return res.status(404).json({ message: 'Reading not found' }); res.json(r);} catch (e) { next(e); } };
const create = async (req, res, next) => { try { res.status(201).json(await readingService.create(req.body)); } catch (e) { next(e); } };
const update = async (req, res, next) => { try { res.json(await readingService.update(req.params.id, req.body)); } catch (e) { next(e); } };
const remove = async (req, res, next) => { try { await readingService.remove(req.params.id); res.status(204).send(); } catch (e) { next(e); } };

module.exports = { getAll, getById, create, update, remove };
