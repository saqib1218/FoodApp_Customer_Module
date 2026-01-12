// src/constants/customerConstants.js
// Common constants used across the customer module

const CUSTOMER_STATUSES = Object.freeze({
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SUSPENDED: 'SUSPENDED'
});

const DEFAULT_PREFERENCES = Object.freeze({
  language: 'en',
  marketingOptIn: false
});

module.exports = {
  CUSTOMER_STATUSES,
  DEFAULT_PREFERENCES
};
