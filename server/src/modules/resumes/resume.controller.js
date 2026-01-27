const resumeService = require("./resume.service");
const path = require("path");
const Resume = require("./resume.model");
const Job = require("../jobs/job.model");

exports.viewResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.resumeId);

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    // 🔐 Ensure recruiter owns the job
    const job = await Job.findById(resume.job);
    if (
      job &&
      job.createdBy.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    return res.sendFile(path.resolve(resume.filePath));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.uploadResume = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "Resume file required" });
    }

    const resume = await resumeService.saveResume(req.file, req.user.id, jobId);

    await resumeService.parseResumeWithAI(resume._id);

    res.status(201).json({
      message: "Resume uploaded & parsed successfully",
      resumeId: resume._id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



//.........................................//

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
