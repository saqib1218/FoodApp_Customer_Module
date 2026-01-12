// src/index.js
// Public entry for the framework-agnostic customer module

// Services
const CustomerService = require('./services/CustomerService');
const CustomerPreferenceService = require('./services/CustomerPreferenceService');

// Repositories
const CustomerRepository = require('./repositories/CustomerRepository');
const CustomerPreferenceRepository = require('./repositories/CustomerPreferenceRepository');

module.exports = {
  // Services
  CustomerService,
  CustomerPreferenceService,
  // Repositories
  CustomerRepository,
  CustomerPreferenceRepository
};
