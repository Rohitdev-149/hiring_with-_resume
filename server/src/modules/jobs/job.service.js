const Job = require("./job.model");

exports.createJob = async (jobData, userId) => {
  const job = await Job.create({
    ...jobData,
    createdBy: userId,
  });
  return job;
};

exports.getAllJobs = async () => {
  return Job.find().populate("createdBy", "name email role");
};
