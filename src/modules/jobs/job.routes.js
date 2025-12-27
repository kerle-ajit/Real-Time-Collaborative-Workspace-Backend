const express = require("express");
const auth = require("../../common/middleware/auth.middleware");
const controller = require("./job.controller");

const router = express.Router();
router.use(auth);

router.post("/jobs", controller.createJob);
router.get("/jobs/:id", controller.getJob);

module.exports = router;
