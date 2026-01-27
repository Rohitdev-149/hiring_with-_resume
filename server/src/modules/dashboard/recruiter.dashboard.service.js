const Job = require("../jobs/job.model");
const Resume = require("../resumes/resume.model");
const { calculateMatch } = require("../../utils/matchUtils");

exports.getRecruiterDashboard = async (recruiterId, minATS = 60) => {
  const jobs = await Job.find({ createdBy: recruiterId });

  const dashboardData = [];

  for (const job of jobs) {
    // Find all resumes for this specific job
    const resumes = await Resume.find({
      job: job._id,
    }).populate("candidate", "name email");

    // Filter by ATS score if provided (only for parsed resumes with ATS score)
    const filteredResumes = resumes.filter((resume) => {
      if (resume.status === "parsed" && resume.atsScore !== undefined) {
        return resume.atsScore >= minATS;
      }
      // Include resumes that haven't been parsed yet or don't have ATS score
      return true;
    });

    let totalScore = 0;
    let scoredCount = 0;

    const rankedCandidates = filteredResumes.map((resume) => {
      // Only calculate match score if resume has been parsed with skills
      let matchScore = 0;
      let matchedSkills = [];
      
      if (resume.status === "parsed" && resume.extractedSkills && resume.extractedSkills.length > 0) {
        const matchResult = calculateMatch(
          job.skills,
          resume.extractedSkills
        );
        matchScore = matchResult.matchScore;
        matchedSkills = matchResult.matchedSkills;
        totalScore += matchScore;
        scoredCount++;
      }

      return {
        candidate: resume.candidate,
        resumeId: resume._id,
        matchScore,
        atsScore: resume.atsScore || 0,
        matchedSkills,
        status: resume.status,
        fileName: resume.fileName,
      };
    });

    // Sort by match score (highest first), then by ATS score
    rankedCandidates.sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore;
      }
      return (b.atsScore || 0) - (a.atsScore || 0);
    });

    dashboardData.push({
      jobId: job._id,
      jobTitle: job.title,
      totalCandidates: filteredResumes.length,
      averageMatchScore:
        scoredCount === 0 ? 0 : Math.round(totalScore / scoredCount),
      topCandidates: rankedCandidates.slice(0, 10), // Show top 10 instead of 5
    });
  }

  return dashboardData;
};
