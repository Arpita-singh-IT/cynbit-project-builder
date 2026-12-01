const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { ApiError } = require('../middleware/errorHandler');
const { getJwtSecret } = require('../middleware/auth');

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function loginAdmin(req, res, next) {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return next(new ApiError(400, 'Email and password are required.'));
  }

  const configuredEmail = process.env.ADMIN_EMAIL;
  const configuredPassword = process.env.ADMIN_PASSWORD;

  if (!configuredEmail || !configuredPassword) {
    return next(
      new ApiError(500, 'Admin credentials are not configured on the server.')
    );
  }

  const emailMatches = safeEqual(
    email.trim().toLowerCase(),
    configuredEmail.trim().toLowerCase()
  );
  const passwordMatches = safeEqual(password, configuredPassword);

  if (!emailMatches || !passwordMatches) {
    return next(new ApiError(401, 'Invalid admin email or password.'));
  }

  const token = jwt.sign(
    {
      role: 'admin',
      email: configuredEmail.trim().toLowerCase(),
    },
    getJwtSecret(),
    { expiresIn: '8h' }
  );

  return res.status(200).json({
    success: true,
    message: 'Signed in successfully.',
    data: {
      token,
      admin: {
        email: configuredEmail.trim().toLowerCase(),
        role: 'admin',
      },
    },
  });
}

function verifyAdminSession(req, res) {
  return res.status(200).json({
    success: true,
    data: {
      admin: req.admin,
    },
  });
}

module.exports = {
  loginAdmin,
  verifyAdminSession,
};
