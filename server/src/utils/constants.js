/**
 * Application Constants
 */

// HTTP Status Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// Error Messages
const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_ALREADY_EXISTS: 'User already exists with this email',
  USER_NOT_FOUND: 'User not found',
  UNAUTHORIZED: 'Not authorized to access this resource',
  FORBIDDEN: 'Access denied',
  RESUME_NOT_FOUND: 'Resume not found',
  JOB_NOT_FOUND: 'Job not found',
  INVALID_FILE: 'Invalid file format',
  FILE_UPLOAD_FAILED: 'File upload failed',
  AI_SERVICE_ERROR: 'Resume parsing failed',
  DATABASE_ERROR: 'Database operation failed',
  VALIDATION_ERROR: 'Validation failed',
};

// Success Messages
const SUCCESS_MESSAGES = {
  REGISTERED_SUCCESSFULLY: 'User registered successfully',
  LOGGED_IN_SUCCESSFULLY: 'Logged in successfully',
  RESUME_UPLOADED_SUCCESSFULLY: 'Resume uploaded and parsed successfully',
  RESUME_RETRIEVED_SUCCESSFULLY: 'Resume retrieved successfully',
  JOB_CREATED_SUCCESSFULLY: 'Job created successfully',
  PROFILE_UPDATED_SUCCESSFULLY: 'Profile updated successfully',
};

// User Roles
const USER_ROLES = {
  ADMIN: 'admin',
  RECRUITER: 'recruiter',
  CANDIDATE: 'candidate',
};

// Resume Status
const RESUME_STATUS = {
  UPLOADED: 'uploaded',
  PARSING: 'parsing',
  PARSED: 'parsed',
  PARSE_FAILED: 'parse_failed',
};

// Job Status
const JOB_STATUS = {
  ACTIVE: 'active',
  CLOSED: 'closed',
  DRAFT: 'draft',
};

// ATS Score Thresholds
const ATS_THRESHOLDS = {
  MINIMUM: 40,
  GOOD: 60,
  EXCELLENT: 80,
};

// File Upload Constraints
const FILE_CONSTRAINTS = {
  MAX_SIZE: parseInt(process.env.MAX_FILE_SIZE || 10485760), // 10MB
  ALLOWED_TYPES: (process.env.ALLOWED_FILE_TYPES || 'pdf,docx').split(','),
  MIME_TYPES: [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ],
};

// JWT
const JWT_CONFIG = {
  EXPIRE: process.env.JWT_EXPIRE || '7d',
};

// Password Requirements
const PASSWORD_REQUIREMENTS = {
  MIN_LENGTH: 8,
  REQUIRE_UPPERCASE: true,
  REQUIRE_NUMBERS: true,
  REQUIRE_SPECIAL: true,
};

// Rate Limiting
const RATE_LIMIT_CONFIG = {
  WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS || 900000), // 15 minutes
  MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || 100),
  AUTH_WINDOW_MS: 60 * 60 * 1000, // 1 hour
  AUTH_MAX_REQUESTS: 5,
};

module.exports = {
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  USER_ROLES,
  RESUME_STATUS,
  JOB_STATUS,
  ATS_THRESHOLDS,
  FILE_CONSTRAINTS,
  JWT_CONFIG,
  PASSWORD_REQUIREMENTS,
  RATE_LIMIT_CONFIG,
};
