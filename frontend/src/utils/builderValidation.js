export function validateStep(step, data) {
  const errors = {};

  if (step === 1) {
    if (!data.projectCategory) {
      errors.projectCategory = 'Please select a project category to continue.';
    }
  }

  if (step === 2) {
    const name = data.projectName.trim();
    if (!name) {
      errors.projectName = 'Project name is required.';
    } else if (name.length < 2 || name.length > 120) {
      errors.projectName = 'Project name must be between 2 and 120 characters.';
    }

    const desc = data.projectDescription.trim();
    if (!desc) {
      errors.projectDescription = 'Project description is required.';
    } else if (desc.length < 10) {
      errors.projectDescription =
        'Please write at least 10 characters describing your project.';
    }

    const problem = data.problemStatement.trim();
    if (!problem) {
      errors.problemStatement = 'Please describe the main problem to solve.';
    } else if (problem.length < 10) {
      errors.problemStatement =
        'Please write at least 10 characters explaining the problem statement.';
    }

    if (!data.requiredFeatures || data.requiredFeatures.length === 0) {
      errors.requiredFeatures = 'Please add at least one required feature.';
    }
  }

  if (step === 3) {
    const totalSelected =
      data.frontendTechnologies.length +
      data.backendTechnologies.length +
      data.databasePreferences.length;
    if (!data.recommendTechnologies && totalSelected === 0) {
      errors.technologies =
        'Select at least one technology or choose "Not sure – Recommend technologies".';
    }
  }

  if (step === 4) {
    if (!data.budget) {
      errors.budget = 'Please choose an estimated budget range.';
    }
    if (!data.timeline) {
      errors.timeline = 'Please choose a target timeline.';
    }
  }

  if (step === 5) {
    const clientName = data.clientName.trim();
    if (!clientName) {
      errors.clientName = 'Full name is required.';
    } else if (clientName.length < 2) {
      errors.clientName = 'Full name must be at least 2 characters.';
    }

    const email = data.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email) {
      errors.email = 'Email address is required.';
    } else if (!emailRegex.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }

    const phone = data.phone.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;
    if (!phone) {
      errors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(phone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
      errors.phone = 'Please enter a valid phone number (7–15 digits).';
    }

    if (data.companyName.trim().length > 120) {
      errors.companyName = 'Company name cannot exceed 120 characters.';
    }
  }

  return errors;
}
