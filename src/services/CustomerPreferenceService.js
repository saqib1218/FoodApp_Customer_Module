// src/services/CustomerPreferenceService.js
// Service handling customer preferences

const { validateId, validatePreference } = require('../validators/customerValidators');

class CustomerPreferenceService {
  constructor({ preferenceRepository } = {}) {
    this.preferenceRepository = preferenceRepository;
  }

  requireDeps() {
    if (!this.preferenceRepository) throw new Error('CustomerPreferenceRepository dependency not provided');
  }

  async setPreference(customerId, key, value) {
    this.requireDeps();
    validateId(customerId);
    validatePreference(key, value);
    return this.preferenceRepository.setPreference(customerId, key, value);
  }

  async getPreferences(customerId) {
    this.requireDeps();
    validateId(customerId);
    return this.preferenceRepository.getPreferences(customerId);
  }

  async removePreference(customerId, key) {
    this.requireDeps();
    validateId(customerId);
    validatePreference(key);
    return this.preferenceRepository.removePreference(customerId, key);
  }
}

module.exports = CustomerPreferenceService;
