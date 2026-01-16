const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    fileName: String,
    filePath: String,
    fileType: String,

    parsedText: String, // NLP later
    extractedSkills: [String],

    atsScore: Number,

    status: {
      type: String,
      enum: ["uploaded", "parsed", "scored"],
      default: "uploaded",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
