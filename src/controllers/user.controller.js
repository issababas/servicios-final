const userService = require('../services/user.service');

const getAll = async (req, res, next) => {
  try { res.json(await userService.getAll()); } catch (e) { next(e); }
};
const getById = async (req, res, next) => {
  try {
    const u = await userService.getById(req.params.id);
    if (!u) return res.status(404).json({ message: 'User not found' });
    res.json(u);
  } catch (e) { next(e); }
};
const create = async (req, res, next) => { try { res.status(201).json(await userService.create(req.body)); } catch (e) { next(e); } };
const update = async (req, res, next) => { try { res.json(await userService.update(req.params.id, req.body)); } catch (e) { next(e); } };
const remove = async (req, res, next) => { try { await userService.remove(req.params.id); res.status(204).send(); } catch (e) { next(e); } };

module.exports = { getAll, getById, create, update, remove };
