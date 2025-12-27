const express = require("express");
const auth = require("../../common/middleware/auth.middleware");
const controller = require("./workspace.controller");

const router = express.Router();
router.use(auth);

router.post("/projects/:projectId/workspaces", controller.create);
router.get("/workspaces/:id", controller.get);

module.exports = router;
