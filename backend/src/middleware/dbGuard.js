const { isDbConnected } = require('../config/db');
const { ApiError } = require('./errorHandler');

function requireDatabaseConnection(req, res, next) {
  if (!isDbConnected()) {
    return next(
      new ApiError(
        503,
        'Database connection is unavailable. Unable to process your request right now.'
      )
    );
  }
  return next();
}

module.exports = { requireDatabaseConnection };
