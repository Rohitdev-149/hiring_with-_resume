const Job = require("./job.model");
const Resume = require("../resumes/resume.model");
const { calculateMatch } = require("../../utils/matchUtils");

exports.matchResumesToJob = async (jobId) => {
  const job = await Job.findById(jobId);
  if (!job) throw new Error("Job not found");

  const resumes = await Resume.find({ status: "parsed" }).populate(
    "candidate",
    "name email"
  );

  const rankedCandidates = resumes.map((resume) => {
    const { matchScore, matchedSkills } = calculateMatch(
      job.skills,
      resume.extractedSkills
    );

    return {
      candidate: resume.candidate,
      resumeId: resume._id,
      matchScore,
      matchedSkills,
    };
  });

  // 🔥 Sort by highest match
  rankedCandidates.sort((a, b) => b.matchScore - a.matchScore);

  return {
    jobTitle: job.title,
    totalCandidates: rankedCandidates.length,
    rankedCandidates,
  };
};
