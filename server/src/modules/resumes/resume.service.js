const Resume = require("./resume.model");
const { parseResume } = require("../../utils/aiClient");
const { calculateATSScore } = require("../../utils/atsScorer");


exports.saveResume = async (file, userId, jobId) => {
  return Resume.create({
    candidate: userId,
    job: jobId,
    fileName: file.originalname,
    filePath: file.path,
    fileType: file.mimetype,
    status: "uploaded",
  });
};


exports.parseResumeWithAI = async (resumeId) => {
  const resume = await Resume.findById(resumeId);
  if (!resume) throw new Error("Resume not found");

  const aiData = await parseResume(resume.filePath);

  // ATS SCORE CALCULATION 🔥
  const { atsScore, metrics } = calculateATSScore(
    aiData.parsed_text_preview,
    aiData.skills
  );

  resume.extractedSkills = aiData.skills;
  resume.parsedText = aiData.parsed_text_preview;
  resume.atsScore = atsScore;
  resume.resumeMetrics = metrics;
  resume.status = "parsed";

  await resume.save();
  return resume;
};


exports.getAllResumes = async () => {
  return Resume.find()
    .populate("candidate", "name email")
    .select("-filePath")
    .exec();
};
