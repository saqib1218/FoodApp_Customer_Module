// src/services/CustomerService.js
// Service orchestrating customer-related operations

const { DEFAULT_PREFERENCES } = require('../constants/customerConstants');
const { validateId, validateCustomerData } = require('../validators/customerValidators');

class CustomerService {
  constructor({ customerRepository, preferenceService } = {}) {
    this.customerRepository = customerRepository;
    this.preferenceService = preferenceService;
  }

  requireDeps() {
    if (!this.customerRepository) throw new Error('CustomerRepository dependency not provided');
  }

  async createCustomer(data) {
    this.requireDeps();
    validateCustomerData(data);
    const customer = await this.customerRepository.create(data);
    // Initialize default preferences if preferenceService is available
    if (this.preferenceService) {
      for (const [k, v] of Object.entries(DEFAULT_PREFERENCES)) {
        await this.preferenceService.setPreference(customer.id, k, v);
      }
    }
    return customer;
  }

  async getCustomerById(id) {
    this.requireDeps();
    validateId(id);
    return this.customerRepository.findById(id);
  }

  async updateCustomer(id, updates) {
    this.requireDeps();
    validateId(id);
    return this.customerRepository.update(id, updates);
  }

  async deleteCustomer(id) {
    this.requireDeps();
    validateId(id);
    await this.customerRepository.delete(id);
    return true;
  }

  async listCustomers(filter) {
    this.requireDeps();
    return this.customerRepository.list(filter);
  }
}

module.exports = CustomerService;
