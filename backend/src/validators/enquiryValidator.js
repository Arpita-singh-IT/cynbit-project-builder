const {
  PROJECT_CATEGORIES,
  FRONTEND_TECHNOLOGIES,
  BACKEND_TECHNOLOGIES,
  DATABASE_PREFERENCES,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
  ENQUIRY_STATUSES,
} = require('../config/constants');

function normalizeStringArray(value) {
  if (!Array.isArray(value)) return [];
  const cleaned = value
    .filter((item) => typeof item === 'string')
    .map((item) => item.trim())
    .filter(Boolean);
  return [...new Set(cleaned)];
}

function validateEnquiryPayload(body) {
  const errors = {};
  const payload = body && typeof body === 'object' ? body : {};

  const projectName =
    typeof payload.projectName === 'string' ? payload.projectName.trim() : '';
  if (!projectName) {
    errors.projectName = 'Project name is required.';
  } else if (projectName.length < 2 || projectName.length > 120) {
    errors.projectName = 'Project name must be between 2 and 120 characters.';
  }

  const projectCategory =
    typeof payload.projectCategory === 'string'
      ? payload.projectCategory.trim()
      : '';
  if (!PROJECT_CATEGORIES.includes(projectCategory)) {
    errors.projectCategory = 'Please select a valid project category.';
  }

  const projectDescription =
    typeof payload.projectDescription === 'string'
      ? payload.projectDescription.trim()
      : '';
  if (!projectDescription) {
    errors.projectDescription = 'Project description is required.';
  } else if (projectDescription.length < 10 || projectDescription.length > 3000) {
    errors.projectDescription =
      'Project description must be between 10 and 3000 characters.';
  }

  const problemStatement =
    typeof payload.problemStatement === 'string'
      ? payload.problemStatement.trim()
      : '';
  if (!problemStatement) {
    errors.problemStatement = 'Problem statement is required.';
  } else if (problemStatement.length < 10 || problemStatement.length > 2000) {
    errors.problemStatement =
      'Problem statement must be between 10 and 2000 characters.';
  }

  const requiredFeatures = normalizeStringArray(payload.requiredFeatures);
  if (requiredFeatures.length === 0) {
    errors.requiredFeatures = 'Please add at least one required feature.';
  } else if (requiredFeatures.length > 30) {
    errors.requiredFeatures = 'You can add up to 30 required features.';
  } else if (requiredFeatures.some((f) => f.length > 150)) {
    errors.requiredFeatures = 'Each feature must be 150 characters or fewer.';
  }

  const recommendTechnologies = Boolean(payload.recommendTechnologies);
  const frontendTechnologies = normalizeStringArray(payload.frontendTechnologies);
  const backendTechnologies = normalizeStringArray(payload.backendTechnologies);
  const databasePreferences = normalizeStringArray(payload.databasePreferences);

  if (frontendTechnologies.some((t) => !FRONTEND_TECHNOLOGIES.includes(t))) {
    errors.frontendTechnologies = 'Contains unsupported frontend technology.';
  }
  if (backendTechnologies.some((t) => !BACKEND_TECHNOLOGIES.includes(t))) {
    errors.backendTechnologies = 'Contains unsupported backend technology.';
  }
  if (databasePreferences.some((t) => !DATABASE_PREFERENCES.includes(t))) {
    errors.databasePreferences = 'Contains unsupported database preference.';
  }

  const totalTechSelected =
    frontendTechnologies.length +
    backendTechnologies.length +
    databasePreferences.length;

  if (!recommendTechnologies && totalTechSelected === 0) {
    errors.technologies =
      'Select at least one technology or choose "Not sure – Recommend technologies".';
  }

  const budget = typeof payload.budget === 'string' ? payload.budget.trim() : '';
  if (!BUDGET_OPTIONS.includes(budget)) {
    errors.budget = 'Please select a valid budget range.';
  }

  const timeline =
    typeof payload.timeline === 'string' ? payload.timeline.trim() : '';
  if (!TIMELINE_OPTIONS.includes(timeline)) {
    errors.timeline = 'Please select a valid timeline.';
  }

  const clientName =
    typeof payload.clientName === 'string' ? payload.clientName.trim() : '';
  if (!clientName) {
    errors.clientName = 'Full name is required.';
  } else if (clientName.length < 2 || clientName.length > 100) {
    errors.clientName = 'Full name must be between 2 and 100 characters.';
  }

  const email =
    typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phone = typeof payload.phone === 'string' ? payload.phone.trim() : '';
  const digitsOnly = phone.replace(/\D/g, '');
  const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!phoneRegex.test(phone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }

  const companyName =
    typeof payload.companyName === 'string' ? payload.companyName.trim() : '';
  if (companyName.length > 120) {
    errors.companyName = 'Company name cannot exceed 120 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      projectName,
      projectCategory,
      projectDescription,
      problemStatement,
      requiredFeatures,
      frontendTechnologies: recommendTechnologies ? [] : frontendTechnologies,
      backendTechnologies: recommendTechnologies ? [] : backendTechnologies,
      databasePreferences: recommendTechnologies ? [] : databasePreferences,
      recommendTechnologies,
      budget,
      timeline,
      clientName,
      email,
      phone,
      companyName,
    },
  };
}

function validateStatusPayload(body) {
  const status =
    body && typeof body.status === 'string' ? body.status.trim() : '';
  if (!ENQUIRY_STATUSES.includes(status)) {
    return {
      isValid: false,
      errors: {
        status: `Status must be one of: ${ENQUIRY_STATUSES.join(', ')}.`,
      },
    };
  }
  return { isValid: true, status };
}

module.exports = {
  validateEnquiryPayload,
  validateStatusPayload,
};
