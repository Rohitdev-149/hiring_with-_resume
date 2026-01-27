const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    matchScore: {
      type: Number,
      default: 0,
    },

    matchedSkills: {
      type: [String],
      default: [],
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
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
    },
    atsScore: {
      type: Number,
      default: 0,
    },

    resumeMetrics: {
      skillsCount: Number,
      wordCount: Number,
      sectionsFound: [String],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
