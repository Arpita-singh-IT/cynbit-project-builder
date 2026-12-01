const express = require('express');
const {
  loginAdmin,
  verifyAdminSession,
} = require('../controllers/authController');
const { requireAdminAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/login', loginAdmin);
router.get('/verify', requireAdminAuth, verifyAdminSession);

module.exports = router;
