// src/db/pool.js
// Attempts to obtain a Pool from the external 'db-service' package.
// This file isolates the integration so consumers can swap the implementation if needed.

let pool = null;

try {
  // Try common patterns
  // NOTE: Adjust these if your db-service exposes a different API.
  const db = require('db-service');
  if (db?.pool) {
    pool = db.pool;
  } else if (typeof db?.getPool === 'function') {
    pool = db.getPool();
  } else if (typeof db?.createPool === 'function') {
    pool = db.createPool();
  }
} catch (err) {
  // 'db-service' may not be installed in some consumer environments.
  // Leave pool as null, the service will fallback to in-memory repository.
}

module.exports = { pool };
