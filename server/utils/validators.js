// Centralized validation functions
exports.isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

exports.isValidPhone = (phone) => {
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
};

exports.isValidName = (name) => {
  return name && name.trim().length > 0 && name.length <= 100;
};

exports.isValidJobTitle = (jobTitle) => {
  return jobTitle && jobTitle.trim().length > 0 && jobTitle.length <= 100;
};