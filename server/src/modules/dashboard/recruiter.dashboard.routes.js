const express = require("express");
const router = express.Router();
const dashboardController = require("./recruiter.dashboard.controller");
const { protect, authorize } = require("../auth/auth.middleware");

router.get(
  "/recruiter",
  protect,
  authorize("recruiter"),
  dashboardController.getDashboard
);

module.exports = router;
