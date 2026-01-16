const axios = require("axios");
const path = require("path");
const fs = require("fs");

const AI_BASE_URL = "http://localhost:8000";

exports.parseResume = async (filePath) => {
  try {
    // 🔥 Convert to absolute path if relative
    let absolutePath = path.isAbsolute(filePath)
      ? filePath
      : path.join(process.cwd(), filePath);

    // 🔥 Normalize Windows path for Python
    const normalizedPath = absolutePath.split("\\").join("/");

    // 🔥 Check if file exists before sending
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`File not found: ${absolutePath}`);
    }

    const response = await axios.post(`${AI_BASE_URL}/parse-resume`, {
      file_path: normalizedPath,
    });

    return response.data;
  } catch (error) {
    console.error("AI SERVICE ERROR:", error.response?.data || error.message);
    throw new Error("Resume parsing failed");
  }
};
