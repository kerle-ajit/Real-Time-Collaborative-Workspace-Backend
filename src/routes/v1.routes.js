const express = require("express");
const authRoutes = require("../modules/auth/auth.routes");
const projectRoutes = require("../modules/projects/project.routes");
const workspaceRoutes = require("../modules/workspaces/workspace.routes");
const jobRoutes = require("../modules/jobs/job.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/projects", projectRoutes);
router.use("/", workspaceRoutes);
router.use("/", jobRoutes);

module.exports = router;
