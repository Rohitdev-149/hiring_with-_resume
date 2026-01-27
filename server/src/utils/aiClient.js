const axios = require('axios');
const path = require('path');
const fs = require('fs');
const logger = require('./logger');

const AI_BASE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';
const AI_TIMEOUT = parseInt(process.env.AI_SERVICE_TIMEOUT || 30000);

exports.parseResume = async (filePath) => {
  try {
    let absolutePath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);

    const normalizedPath = absolutePath.split('\\').join('/');

    if (!fs.existsSync(absolutePath)) {
      logger.error(`File not found: ${absolutePath}`);
      throw new Error(`File not found: ${absolutePath}`);
    }

    logger.info(`Parsing resume: ${filePath}`);

    const response = await axios.post(
      `${AI_BASE_URL}/parse-resume`,
      { file_path: normalizedPath },
      { timeout: AI_TIMEOUT }
    );

    logger.info(`Resume parsed successfully: ${filePath}`);
    return response.data;
  } catch (error) {
    logger.error('AI SERVICE ERROR:', {
      message: error.message,
      response: error.response?.data,
    });
    throw new Error('Resume parsing failed');
  }
};
