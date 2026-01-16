const Resume = require("./resume.model");
const { parseResume } = require("../../utils/aiClient");

exports.saveResume = async (file, userId) => {
  return Resume.create({
    candidate: userId,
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

  resume.extractedSkills = aiData.skills;
  resume.parsedText = aiData.parsed_text_preview;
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
