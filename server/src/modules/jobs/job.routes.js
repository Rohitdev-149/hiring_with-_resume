const express = require("express");
const router = express.Router();

const jobController = require("./job.controller");
const { protect, authorize } = require("../auth/auth.middleware");
const { validate, createJobSchema } = require("../../middlewares/validation");

router.post(
  "/",
  protect,
  authorize("recruiter", "admin"),
  validate(createJobSchema),
  jobController.createJob
);

router.get("/", protect, jobController.getJobs);

router.get(
  "/:jobId/match",
  protect,
  authorize("recruiter", "admin"),
  jobController.matchCandidates
);


module.exports = router;
    