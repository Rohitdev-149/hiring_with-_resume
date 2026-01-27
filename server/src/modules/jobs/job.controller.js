const jobService = require("./job.service");

const matchService = require("./job.match.service");



exports.createJob = async (req, res) => {
  try {
    const job = await jobService.createJob(req.body, req.user.id);
    res.status(201).json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const jobs = await jobService.getAllJobs();
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.matchCandidates = async (req, res) => {
  try {
    const result = await matchService.matchResumesToJob(req.params.jobId);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
