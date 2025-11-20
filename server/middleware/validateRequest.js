const validator = require('validator');

const validateRequest = (req, res, next) => {
  const { name, email, phone, jobTitle } = req.body;
  const errors = [];

  // Name validation
  if (!name || name.trim().length === 0) {
    errors.push('Name is required');
  } else if (name.length > 100) {
    errors.push('Name cannot exceed 100 characters');
  }

  // Email validation
  if (!email || !validator.isEmail(email)) {
    errors.push('Please provide a valid email address');
  }

  // Phone validation
  if (!phone || !/^\d{10}$/.test(phone)) {
    errors.push('Phone must be exactly 10 digits');
  }

  // Job title validation
  if (!jobTitle || jobTitle.trim().length === 0) {
    errors.push('Job title is required');
  } else if (jobTitle.length > 100) {
    errors.push('Job title cannot exceed 100 characters');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: errors.join(', ')
    });
  }

  next();
};

module.exports = validateRequest;