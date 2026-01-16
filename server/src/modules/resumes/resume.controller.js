const resumeService = require("./resume.service");

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume file required" });
    }

    const resume = await resumeService.saveResume(req.file, req.user.id);

    // 🔥 AI INTEGRATION
    await resumeService.parseResumeWithAI(resume._id);

    res.status(201).json({
      message: "Resume uploaded & parsed successfully",
      resumeId: resume._id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllResumes = async (req, res) => {
  try {
    const resumes = await resumeService.getAllResumes();
    res.status(200).json({
      message: "Resumes retrieved successfully",
      resumes,
    });
  } catch (error) {  
    res.status(500).json({ message: error.message });
  }
};
