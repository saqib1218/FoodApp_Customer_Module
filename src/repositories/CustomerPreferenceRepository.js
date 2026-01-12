// src/repositories/CustomerPreferenceRepository.js
// In-memory preferences keyed by customerId

class CustomerPreferenceRepository {
  constructor() {
    // Map<customerId, Map<key, value>>
    this._store = new Map();
  }

  async setPreference(customerId, key, value) {
    const cid = String(customerId);
    if (!this._store.has(cid)) this._store.set(cid, new Map());
    this._store.get(cid).set(String(key), value);
    return { customerId: cid, key: String(key), value };
  }

  async getPreferences(customerId) {
    const cid = String(customerId);
    const map = this._store.get(cid) || new Map();
    const obj = {};
    for (const [k, v] of map.entries()) obj[k] = v;
    return obj;
  }

  async removePreference(customerId, key) {
    const cid = String(customerId);
    const map = this._store.get(cid);
    if (!map) return false;
    return map.delete(String(key));
  }
}

module.exports = CustomerPreferenceRepository;
