const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../users/user.model');
const logger = require('../../utils/logger');
const { ERROR_MESSAGES, SUCCESS_MESSAGES, HTTP_STATUS } = require('../../utils/constants');

const generateToken = (userId, role) => {
  return jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

exports.registerUser = async (data) => {
  const { name, email, password, role } = data;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const error = new Error(ERROR_MESSAGES.USER_ALREADY_EXISTS);
    error.statusCode = HTTP_STATUS.CONFLICT;
    throw error;
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || 'candidate',
  });

  // Generate token
  const token = generateToken(user._id, user.role);

  logger.info(`✅ User registered: ${email} as ${user.role}`);

  return {
    success: true,
    statusCode: HTTP_STATUS.CREATED,
    message: SUCCESS_MESSAGES.REGISTERED_SUCCESSFULLY,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
};

exports.loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    const error = new Error(ERROR_MESSAGES.INVALID_CREDENTIALS);
    error.statusCode = HTTP_STATUS.UNAUTHORIZED;
    throw error;
  }

  // Verify password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const error = new Error(ERROR_MESSAGES.INVALID_CREDENTIALS);
    error.statusCode = HTTP_STATUS.UNAUTHORIZED;
    throw error;
  }

  // Generate token
  const token = generateToken(user._id, user.role);

  logger.info(`✅ User logged in: ${email}`);

  return {
    success: true,
    statusCode: HTTP_STATUS.OK,
    message: SUCCESS_MESSAGES.LOGGED_IN_SUCCESSFULLY,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
};

exports.getUserProfile = async (userId) => {
  const user = await User.findById(userId).select('-password');

  if (!user) {
    const error = new Error(ERROR_MESSAGES.USER_NOT_FOUND);
    error.statusCode = HTTP_STATUS.NOT_FOUND;
    throw error;
  }

  return {
    success: true,
    statusCode: HTTP_STATUS.OK,
    user,
  };
};

exports.updateUserProfile = async (userId, data) => {
  // Prevent password changes through this endpoint
  if (data.password) {
    delete data.password;
  }

  const user = await User.findByIdAndUpdate(userId, data, {
    new: true,
    runValidators: true,
  }).select('-password');

  if (!user) {
    const error = new Error(ERROR_MESSAGES.USER_NOT_FOUND);
    error.statusCode = HTTP_STATUS.NOT_FOUND;
    throw error;
  }

  logger.info(`✅ User profile updated: ${userId}`);

  return {
    success: true,
    statusCode: HTTP_STATUS.OK,
    message: SUCCESS_MESSAGES.PROFILE_UPDATED_SUCCESSFULLY,
    user,
  };
};
