const mongoose = require('mongoose');

module.exports = (paramName = 'id') => (req, res, next) => {
  const id = req.params[paramName] || req.body[paramName];
  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: `${paramName} is not a valid ObjectId` });
  }
  next();
};
