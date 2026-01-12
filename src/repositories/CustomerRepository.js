// src/repositories/CustomerRepository.js
// In-memory implementation for demonstration; replace with real storage in production.

const { NotFoundError, DuplicateError } = require('../errors/CustomerErrors');
const { CUSTOMER_STATUSES } = require('../constants/customerConstants');

class CustomerRepository {
  constructor() {
    this._byId = new Map();
    this._seq = 1;
  }

  _nextId() {
    return String(this._seq++);
  }

  async create(customer) {
    if (customer.id && this._byId.has(String(customer.id))) {
      throw new DuplicateError(`Customer with id ${customer.id} already exists`);
    }
    const id = customer.id ? String(customer.id) : this._nextId();
    const toSave = {
      id,
      status: CUSTOMER_STATUSES.ACTIVE,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...customer,
    };
    this._byId.set(id, toSave);
    return { ...toSave };
  }

  async findById(id) {
    const item = this._byId.get(String(id));
    if (!item) return null;
    return { ...item };
  }

  async update(id, updates) {
    const key = String(id);
    const existing = this._byId.get(key);
    if (!existing) throw new NotFoundError(`Customer ${id} not found`);
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    this._byId.set(key, updated);
    return { ...updated };
  }

  async delete(id) {
    const key = String(id);
    const existed = this._byId.delete(key);
    if (!existed) throw new NotFoundError(`Customer ${id} not found`);
    return true;
  }

  async list(filter = {}) {
    // naive filtering on name/status
    const all = Array.from(this._byId.values()).map(v => ({ ...v }));
    return all.filter(item => {
      if (filter.name && !String(item.name).toLowerCase().includes(String(filter.name).toLowerCase())) return false;
      if (filter.status && item.status !== filter.status) return false;
      return true;
    });
  }
}

module.exports = CustomerRepository;
