const { AsyncLocalStorage } = require('node:async_hooks');

const asyncLocalStorage = new AsyncLocalStorage();

/**
 * Middleware to initialize async local storage for each request.
 * Runs a new instance of async local storage for each request.
 * @returns {Function} Middleware function to initialize async local storage.
 */
function init() {
  return (req, res, next) => {
    asyncLocalStorage.run(new Map(), () => {
      next();
    });
  };
}

module.exports = {
  /**
   * Initializes async local storage middleware.
   * @type {Function}
   */
  init,

  /**
   * Instance of AsyncLocalStorage.
   * @type {AsyncLocalStorage}
   */
  asyncLocalStorage,

  /**
   * Retrieves the current store from async local storage.
   * @returns {Map|null} The current store or null if not available.
   */
  getStorage: () => asyncLocalStorage.getStore() || null,
};
