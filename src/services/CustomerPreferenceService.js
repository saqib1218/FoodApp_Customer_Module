// src/services/CustomerPreferenceService.js
// Service handling customer preferences

const { validateId, validatePreference } = require('../validators/customerValidators');
const { pool } = require('../db/pool');

class CustomerPreferenceService {
  constructor({ preferenceRepository } = {}) {
    this.preferenceRepository = preferenceRepository;
    this._dbReady = false;
  }

  requireDeps() {
    if (!this.preferenceRepository && !pool) {
      throw new Error('CustomerPreferenceRepository dependency not provided and no DB pool available');
    }
  }

  async ensureDb() {
    if (this._dbReady || !pool) return;
    // Create table if it doesn't exist. Adjust to your DB dialect if needed.
    const createSQL = `
      CREATE TABLE IF NOT EXISTS customer_preferences (
        customer_id TEXT NOT NULL,
        preference_id TEXT NOT NULL,
        category TEXT NULL,
        type TEXT NULL,
        value JSONB NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        UNIQUE (customer_id, preference_id)
      );
    `;
    await pool.query(createSQL);
    this._dbReady = true;
  }

  // Internal DB-backed implementations (used when no repository is injected)
  async _dbSetPreference(customerId, key, value) {
    await this.ensureDb();
    const sql = `
      INSERT INTO customer_preferences (
        customer_id, preference_id, category, type, value, updated_at
      ) VALUES ($1, $2, $3, $4, $5, NOW())
      ON CONFLICT (customer_id, preference_id)
      DO UPDATE SET
        category = EXCLUDED.category,
        type = EXCLUDED.type,
        value = EXCLUDED.value,
        updated_at = NOW()
      RETURNING customer_id, preference_id, category, type, value
    `;
    const vals = [
      String(customerId),
      String(key),
      value?.category ?? null,
      value?.type ?? null,
      value ?? null,
    ];
    const { rows } = await pool.query(sql, vals);
    const r = rows[0];
    return {
      customerId: String(r.customer_id),
      key: r.preference_id,
      value: r.value ?? { category: r.category, type: r.type },
    };
  }

  async _dbGetPreferences(customerId) {
    await this.ensureDb();
    const sql = `
      SELECT preference_id, category, type, value
      FROM customer_preferences
      WHERE customer_id = $1
    `;
    const { rows } = await pool.query(sql, [String(customerId)]);
    const obj = {};
    for (const row of rows) {
      obj[row.preference_id] = row.value ?? { category: row.category, type: row.type };
    }
    return obj;
  }

  async _dbRemovePreference(customerId, key) {
    await this.ensureDb();
    const sql = `
      DELETE FROM customer_preferences
      WHERE customer_id = $1 AND preference_id = $2
    `;
    const { rowCount } = await pool.query(sql, [String(customerId), String(key)]);
    return rowCount > 0;
  }

  async setPreference(customerId, key, value) {
    this.requireDeps();
    validateId(customerId);
    validatePreference(key, value);
    if (this.preferenceRepository) {
      return this.preferenceRepository.setPreference(customerId, key, value);
    }
    return this._dbSetPreference(customerId, key, value);
  }

  async getPreferences(customerId) {
    this.requireDeps();
    validateId(customerId);
    if (this.preferenceRepository) {
      return this.preferenceRepository.getPreferences(customerId);
    }
    return this._dbGetPreferences(customerId);
  }

  async removePreference(customerId, key) {
    this.requireDeps();
    validateId(customerId);
    validatePreference(key);
    if (this.preferenceRepository) {
      return this.preferenceRepository.removePreference(customerId, key);
    }
    return this._dbRemovePreference(customerId, key);
  }
}

module.exports = CustomerPreferenceService;
