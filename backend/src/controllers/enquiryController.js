const mongoose = require('mongoose');
const Enquiry = require('../models/Enquiry');
const { ApiError } = require('../middleware/errorHandler');
const {
  validateEnquiryPayload,
  validateStatusPayload,
} = require('../validators/enquiryValidator');
const { PROJECT_CATEGORIES, ENQUIRY_STATUSES } = require('../config/constants');

async function createEnquiry(req, res, next) {
  try {
    const { isValid, errors, sanitized } = validateEnquiryPayload(req.body);
    if (!isValid) {
      return next(new ApiError(400, 'Please fix the validation errors.', errors));
    }

    const enquiry = await Enquiry.create({
      ...sanitized,
      status: 'New',
    });

    return res.status(201).json({
      success: true,
      message: 'Project enquiry submitted successfully.',
      data: enquiry,
    });
  } catch (err) {
    return next(err);
  }
}

async function getAllEnquiries(req, res, next) {
  try {
    const { status, category, search } = req.query;
    const filter = {};

    if (status && status !== 'All') {
      if (!ENQUIRY_STATUSES.includes(status)) {
        return next(new ApiError(400, 'Invalid status filter value.'));
      }
      filter.status = status;
    }

    if (category && category !== 'All') {
      if (!PROJECT_CATEGORIES.includes(category)) {
        return next(new ApiError(400, 'Invalid category filter value.'));
      }
      filter.projectCategory = category;
    }

    if (typeof search === 'string' && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [
        { clientName: regex },
        { projectName: regex },
        { email: regex },
        { companyName: regex },
      ];
    }

    const [enquiries, statusAgg] = await Promise.all([
      Enquiry.find(filter).sort({ createdAt: -1 }).lean(),
      Enquiry.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
    ]);

    const countsByStatus = statusAgg.reduce((acc, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {});

    const stats = {
      total: Object.values(countsByStatus).reduce((sum, n) => sum + n, 0),
      new: countsByStatus['New'] || 0,
      underReview: countsByStatus['Under Review'] || 0,
      completed: countsByStatus['Completed'] || 0,
    };

    return res.status(200).json({
      success: true,
      count: enquiries.length,
      stats,
      data: enquiries,
    });
  } catch (err) {
    return next(err);
  }
}

async function getEnquiryById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ApiError(400, 'Invalid enquiry ID format.'));
    }

    const enquiry = await Enquiry.findById(id).lean();
    if (!enquiry) {
      return next(new ApiError(404, 'Enquiry not found.'));
    }

    return res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (err) {
    return next(err);
  }
}

async function updateEnquiryStatus(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ApiError(400, 'Invalid enquiry ID format.'));
    }

    const { isValid, errors, status } = validateStatusPayload(req.body);
    if (!isValid) {
      return next(new ApiError(400, 'Invalid status value.', errors));
    }

    const updated = await Enquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return next(new ApiError(404, 'Enquiry not found.'));
    }

    return res.status(200).json({
      success: true,
      message: `Enquiry status updated to "${status}".`,
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
}

async function deleteEnquiry(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ApiError(400, 'Invalid enquiry ID format.'));
    }

    const deleted = await Enquiry.findByIdAndDelete(id).lean();
    if (!deleted) {
      return next(new ApiError(404, 'Enquiry not found.'));
    }

    return res.status(200).json({
      success: true,
      message: 'Enquiry deleted successfully.',
      data: { _id: deleted._id },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createEnquiry,
  getAllEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  deleteEnquiry,
};
