// src/errors/CustomerErrors.js
// Custom error types for the customer module

class CustomerError extends Error {
  constructor(message, code = 'CUSTOMER_ERROR') {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    Error.captureStackTrace?.(this, this.constructor);
  }
}

class ValidationError extends CustomerError {
  constructor(message) {
    super(message, 'VALIDATION_ERROR');
  }
}

class NotFoundError extends CustomerError {
  constructor(message) {
    super(message, 'NOT_FOUND');
  }
}

class DuplicateError extends CustomerError {
  constructor(message) {
    super(message, 'DUPLICATE');
  }
}

module.exports = {
  CustomerError,
  ValidationError,
  NotFoundError,
  DuplicateError
};
