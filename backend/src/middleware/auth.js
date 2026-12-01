const jwt = require('jsonwebtoken');
const { ApiError } = require('./errorHandler');

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new ApiError(500, 'Server authentication secret is not configured');
  }
  return secret;
}

function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(
      new ApiError(401, 'Authentication required. Please sign in as admin.')
    );
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return next(new ApiError(401, 'Authentication token missing.'));
  }

  try {
    const payload = jwt.verify(token, getJwtSecret());
    if (payload.role !== 'admin') {
      return next(new ApiError(403, 'Insufficient permissions.'));
    }
    req.admin = payload;
    return next();
  } catch (err) {
    if (err instanceof ApiError) {
      return next(err);
    }
    return next(new ApiError(401, 'Invalid or expired admin session.'));
  }
}

module.exports = {
  getJwtSecret,
  requireAdminAuth,
};
