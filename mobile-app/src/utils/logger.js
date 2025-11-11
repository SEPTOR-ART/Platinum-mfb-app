/**
 * Log levels
 */
const LOG_LEVELS = {
  ERROR: 0,
  WARN: 1,
  INFO: 2,
  DEBUG: 3,
};

/**
 * Current log level (in a real app, this would be configurable)
 */
const CURRENT_LOG_LEVEL = LOG_LEVELS.DEBUG;

/**
 * Log a message
 * @param {string} level - Log level
 * @param {string} message - Message to log
 * @param {...any} args - Additional arguments
 */
const log = (level, message, ...args) => {
  // In a real app, you might want to send logs to a remote server
  // or use a more sophisticated logging library
  
  if (LOG_LEVELS[level] <= CURRENT_LOG_LEVEL) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level}] ${message}`;
    
    switch (level) {
      case 'ERROR':
        console.error(logMessage, ...args);
        break;
      case 'WARN':
        console.warn(logMessage, ...args);
        break;
      case 'INFO':
        console.info(logMessage, ...args);
        break;
      case 'DEBUG':
        console.debug(logMessage, ...args);
        break;
      default:
        console.log(logMessage, ...args);
    }
  }
};

/**
 * Log an error message
 * @param {string} message - Error message
 * @param {...any} args - Additional arguments
 */
export const logError = (message, ...args) => {
  log('ERROR', message, ...args);
};

/**
 * Log a warning message
 * @param {string} message - Warning message
 * @param {...any} args - Additional arguments
 */
export const logWarn = (message, ...args) => {
  log('WARN', message, ...args);
};

/**
 * Log an info message
 * @param {string} message - Info message
 * @param {...any} args - Additional arguments
 */
export const logInfo = (message, ...args) => {
  log('INFO', message, ...args);
};

/**
 * Log a debug message
 * @param {string} message - Debug message
 * @param {...any} args - Additional arguments
 */
export const logDebug = (message, ...args) => {
  log('DEBUG', message, ...args);
};

/**
 * Log an API request
 * @param {string} method - HTTP method
 * @param {string} url - Request URL
 * @param {Object} data - Request data
 */
export const logApiRequest = (method, url, data = null) => {
  logDebug(`API Request: ${method} ${url}`, data);
};

/**
 * Log an API response
 * @param {string} method - HTTP method
 * @param {string} url - Request URL
 * @param {Object} response - Response data
 */
export const logApiResponse = (method, url, response) => {
  logDebug(`API Response: ${method} ${url}`, response);
};

/**
 * Log an API error
 * @param {string} method - HTTP method
 * @param {string} url - Request URL
 * @param {Object} error - Error data
 */
export const logApiError = (method, url, error) => {
  logError(`API Error: ${method} ${url}`, error);
};