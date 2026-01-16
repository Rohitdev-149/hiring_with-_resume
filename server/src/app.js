const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./modules/auth/auth.routes");
const jobRoutes = require("./modules/jobs/job.routes");
const resumeRoutes = require("./modules/resumes/resume.routes");


const app = express();

/**
 * 🔥 BODY PARSER — MUST BE FIRST
 */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

/**
 * 🔥 ROUTES AFTER BODY PARSER
 */
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/resumes", resumeRoutes);

module.exports = app;
