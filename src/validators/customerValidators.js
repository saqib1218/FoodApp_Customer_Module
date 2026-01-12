// src/validators/customerValidators.js
// Validation helpers for customer data

const { ValidationError } = require('../errors/CustomerErrors');

function validateId(id) {
  if (id === undefined || id === null || (typeof id !== 'string' && typeof id !== 'number')) {
    throw new ValidationError('Invalid id: expected a string or number');
  }
}

function validateCustomerData(data) {
  if (!data || typeof data !== 'object') {
    throw new ValidationError('Invalid customer data: expected an object');
  }
  if (!data.name || typeof data.name !== 'string') {
    throw new ValidationError('Invalid customer name: expected a non-empty string');
  }
  if (data.email && typeof data.email !== 'string') {
    throw new ValidationError('Invalid email: expected a string');
  }
}

function validatePreference(key, value) {
  if (!key || typeof key !== 'string') {
    throw new ValidationError('Invalid preference key: expected a non-empty string');
  }
  // value can be any JSON-serializable type; no strict checks here
}

module.exports = {
  validateId,
  validateCustomerData,
  validatePreference
};
