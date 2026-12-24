const { randomUUID: uuid } = require('node:crypto');
const { asyncLocalStorage } = require('./async-local-storage.middleware');

/**
 * Middleware to add context to the request.
 * Adds a unique request ID and user ID to the async local storage.
 * @returns {Function} Middleware function to add context.
 */
function addContext() {
  return (req, res, next) => {
    const userId = req.userData?.user?.id;
    const requestId = uuid();
    asyncLocalStorage.getStore().set('requestId', requestId);
    asyncLocalStorage.getStore().set('userId', userId);
    next();
  };
}

/**
 * Adds a unique request ID to the async local storage.
 */
function addRequestIdToContext() {
  const requestId = uuid();
  asyncLocalStorage.getStore().set('requestId', requestId);
}

/**
 * Adds a user ID to the async local storage.
 * @param {string} userId - The user ID to add to the context.
 */
function addUserIdToContext(userId) {
  asyncLocalStorage.getStore().set('userId', userId);
}

module.exports = {
  addContext,
  addRequestIdToContext,
  addUserIdToContext,
};
