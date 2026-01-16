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

router.post(
  "/upload",
  protect,
  authorize("candidate"),
  upload.single("resume"),
  resumeController.uploadResume
);

router.get(
  "/",
  protect,
  authorize("recruiter", "admin"),
  resumeController.getAllResumes
);

module.exports = router;
