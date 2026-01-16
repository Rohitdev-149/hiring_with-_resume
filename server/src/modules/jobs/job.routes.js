const express = require("express");
const router = express.Router();

const jobController = require("./job.controller");
const { protect, authorize } = require("../auth/auth.middleware");

router.post(
  "/",
  protect,
  authorize("recruiter", "admin"),
  jobController.createJob
);

router.get("/", protect, jobController.getJobs);

module.exports = router;
    