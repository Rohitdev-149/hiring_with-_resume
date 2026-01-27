const authService = require('./auth.service');
const logger = require('../../utils/logger');

/**
 * Register Controller
 */
exports.register = async (req, res) => {
  const result = await authService.registerUser(req.body);
  res.status(result.statusCode).json(result);
};

/**
 * Login Controller
 */
exports.login = async (req, res) => {
  const result = await authService.loginUser(req.body.email, req.body.password);
  res.status(result.statusCode).json(result);
};

/**
 * Get Profile Controller
 */
exports.getProfile = async (req, res) => {
  const result = await authService.getUserProfile(req.user.id);
  res.status(result.statusCode).json(result);
};

/**
 * Update Profile Controller
 */
exports.updateProfile = async (req, res) => {
  const result = await authService.updateUserProfile(req.user.id, req.body);
  res.status(result.statusCode).json(result);
};
