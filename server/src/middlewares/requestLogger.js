const morgan = require('morgan');
const { v4: uuidv4 } = require('uuid');
const logger = require('../utils/logger');

/**
 * Custom Morgan token to add request ID
 */
morgan.token('id', (req) => req.id);

/**
 * Request ID middleware
 * Adds unique ID to each request for tracking
 */
const requestIdMiddleware = (req, res, next) => {
  req.id = uuidv4();
  res.setHeader('X-Request-ID', req.id);
  next();
};

/**
 * Custom Morgan stream for Winston
 */
const morganStream = {
  write: (message) => logger.info(message.trim()),
};

/**
 * Morgan configuration
 */
const morganConfig = morgan(
  ':id :remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" :response-time ms',
  { stream: morganStream }
);

module.exports = {
  requestIdMiddleware,
  morganConfig,
};
