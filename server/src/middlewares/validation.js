const Joi = require('joi');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../utils/constants');

/**
 * Validation middleware factory
 * Usage: router.post('/register', validate(registerSchema), controller.register)
 */
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const message = error.details.map((detail) => detail.message).join(', ');
      return res.status(HTTP_STATUS.UNPROCESSABLE_ENTITY).json({
        success: false,
        statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
        message: ERROR_MESSAGES.VALIDATION_ERROR,
        errors: error.details,
      });
    }

    // Replace req.body with validated data
    req.body = value;
    next();
  };
};

// ============================================
// VALIDATION SCHEMAS
// ============================================

const registerSchema = Joi.object({
  name: Joi.string().trim().required().min(2).max(100),
  email: Joi.string().email().lowercase().required(),
  password: Joi.string()
    .required()
    .min(8)
    .pattern(/[A-Z]/, 'uppercase')
    .pattern(/[0-9]/, 'number')
    .pattern(/[!@#$%^&*]/, 'special character'),
  role: Joi.string().valid('recruiter', 'candidate').default('candidate'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().lowercase().required(),
  password: Joi.string().required(),
});

const updateProfileSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  email: Joi.string().email().lowercase(),
  phone: Joi.string().optional(),
}).min(1);

const createJobSchema = Joi.object({
  title: Joi.string().required().min(3).max(200),
  description: Joi.string().required().min(10),
  skills: Joi.array().items(Joi.string().trim().min(1)).min(1).required(),
  location: Joi.string().allow('').optional(),
  employmentType: Joi.string().valid('full-time', 'part-time', 'contract', 'internship').optional(),
  experience: Joi.object({
    min: Joi.number().integer().min(0).optional().allow(null),
    max: Joi.number().integer().min(0).optional().allow(null),
  }).optional(),
  salary: Joi.object({
    min: Joi.number().positive(),
    max: Joi.number().positive().greater(Joi.ref('min')),
  }).optional(),
});

module.exports = {
  validate,
  registerSchema,
  loginSchema,
  updateProfileSchema,
  createJobSchema,
};
