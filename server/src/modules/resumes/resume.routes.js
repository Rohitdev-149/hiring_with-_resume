const express = require("express");
const multer = require("multer");
const path = require("path");

const { protect, authorize } = require("../auth/auth.middleware");
const resumeController = require("./resume.controller");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// Candidate uploads resume for a job
router.post(
  "/upload/:jobId",
  protect,
  authorize("candidate"),
  upload.single("resume"),
  resumeController.uploadResume
);

// Recruiter/Admin views a resume PDF
router.get(
  "/:resumeId/view",
  protect,
  authorize("recruiter", "admin"),
  resumeController.viewResume
);

// (Optional) Get all resumes
router.get(
  "/",
  protect,
  authorize("recruiter", "admin"),
  resumeController.getAllResumes
);

module.exports = router;
