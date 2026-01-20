require('express-async-errors');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');

const errorHandler = require('./middlewares/errorHandler');
const { requestIdMiddleware, morganConfig } = require('./middlewares/requestLogger');
const { apiLimiter } = require('./middlewares/rateLimiter');
const logger = require('./utils/logger');

const authRoutes = require('./modules/auth/auth.routes');
const jobRoutes = require('./modules/jobs/job.routes');
const resumeRoutes = require('./modules/resumes/resume.routes');
const dashboardRoutes = require('./modules/dashboard/recruiter.dashboard.routes');

const app = express();

/**
 * 🔥 SECURITY MIDDLEWARE - MUST BE FIRST
 */
app.use(helmet());
app.use(compression());

/**
 * 🔥 REQUEST TRACKING - LOGGING
 */
app.use(requestIdMiddleware);
app.use(morganConfig);

/**
 * 🔥 BODY PARSER — MUST BE BEFORE ROUTES
 */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

/**
 * 🔥 CORS - WITH WHITELIST
 */
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000')
  .split(',')
  .map(origin => origin.trim())
  .filter(origin => origin.length > 0);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        logger.warn({
          message: 'CORS blocked request',
          origin,
          allowedOrigins,
        });
        callback(new Error(`Origin ${origin} not allowed by CORS`));
      }
    },
    credentials: true,
  })
);

/**
 * 🔥 RATE LIMITING
 */
app.use('/api/', apiLimiter);

/**
 * 🔥 HEALTH CHECK ENDPOINT
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

/**
 * 🔥 ROUTES AFTER MIDDLEWARE
 */
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/dashboard', dashboardRoutes);

/**
 * 🔥 404 HANDLER
 */
app.use((req, res, next) => {
  logger.warn({
    message: 'Route not found',
    path: req.originalUrl,
    method: req.method,
    ip: req.ip,
  });
  
  res.status(404).json({
    success: false,
    statusCode: 404,
    message: `Route ${req.originalUrl} not found`,
  });
});

/**
 * 🔥 GLOBAL ERROR HANDLER — MUST BE LAST MIDDLEWARE
 */
app.use(errorHandler);

/**
 * 🔥 UNHANDLED REJECTION HANDLER
 */
process.on('unhandledRejection', (reason, promise) => {
  logger.error({
    message: 'Unhandled Rejection at Promise',
    reason,
    promise,
  });
});

module.exports = app;
