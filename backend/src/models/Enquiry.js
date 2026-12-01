const mongoose = require('mongoose');
const {
  PROJECT_CATEGORIES,
  FRONTEND_TECHNOLOGIES,
  BACKEND_TECHNOLOGIES,
  DATABASE_PREFERENCES,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
  ENQUIRY_STATUSES,
} = require('../config/constants');

const enquirySchema = new mongoose.Schema(
  {
    projectName: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
      minlength: [2, 'Project name must be at least 2 characters'],
      maxlength: [120, 'Project name cannot exceed 120 characters'],
    },
    projectCategory: {
      type: String,
      required: [true, 'Project category is required'],
      enum: {
        values: PROJECT_CATEGORIES,
        message: 'Invalid project category selected',
      },
    },
    projectDescription: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      minlength: [10, 'Project description must be at least 10 characters'],
      maxlength: [3000, 'Project description cannot exceed 3000 characters'],
    },
    problemStatement: {
      type: String,
      required: [true, 'Problem statement is required'],
      trim: true,
      minlength: [10, 'Problem statement must be at least 10 characters'],
      maxlength: [2000, 'Problem statement cannot exceed 2000 characters'],
    },
    requiredFeatures: {
      type: [String],
      required: [true, 'At least one required feature must be provided'],
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.length > 0 &&
          arr.every((item) => typeof item === 'string' && item.trim().length > 0),
        message: 'Please provide at least one valid feature',
      },
    },
    frontendTechnologies: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.every((item) => FRONTEND_TECHNOLOGIES.includes(item)),
        message: 'Invalid frontend technology preference',
      },
    },
    backendTechnologies: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.every((item) => BACKEND_TECHNOLOGIES.includes(item)),
        message: 'Invalid backend technology preference',
      },
    },
    databasePreferences: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.every((item) => DATABASE_PREFERENCES.includes(item)),
        message: 'Invalid database preference',
      },
    },
    recommendTechnologies: {
      type: Boolean,
      default: false,
    },
    budget: {
      type: String,
      required: [true, 'Budget selection is required'],
      enum: {
        values: BUDGET_OPTIONS,
        message: 'Invalid budget option selected',
      },
    },
    timeline: {
      type: String,
      required: [true, 'Timeline selection is required'],
      enum: {
        values: TIMELINE_OPTIONS,
        message: 'Invalid timeline option selected',
      },
    },
    clientName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
        'Please enter a valid email address',
      ],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [
        /^\+?[0-9\s\-()]{7,20}$/,
        'Please enter a valid phone number',
      ],
    },
    companyName: {
      type: String,
      trim: true,
      maxlength: [120, 'Company name cannot exceed 120 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: ENQUIRY_STATUSES,
        message: 'Invalid enquiry status',
      },
      default: 'New',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ status: 1, projectCategory: 1 });

module.exports = mongoose.model('Enquiry', enquirySchema);
