const express = require('express');
const {
  createEnquiry,
  getAllEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  deleteEnquiry,
} = require('../controllers/enquiryController');
const { requireAdminAuth } = require('../middleware/auth');
const { requireDatabaseConnection } = require('../middleware/dbGuard');

const router = express.Router();

// Public submission endpoint for prospective clients
router.post('/', requireDatabaseConnection, createEnquiry);

// Protected admin endpoints
router.get('/', requireAdminAuth, requireDatabaseConnection, getAllEnquiries);
router.get('/:id', requireAdminAuth, requireDatabaseConnection, getEnquiryById);
router.patch(
  '/:id/status',
  requireAdminAuth,
  requireDatabaseConnection,
  updateEnquiryStatus
);
router.delete(
  '/:id',
  requireAdminAuth,
  requireDatabaseConnection,
  deleteEnquiry
);

module.exports = router;
