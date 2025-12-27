const express = require("express");
const auth = require("../../common/middleware/auth.middleware");
const controller = require("./project.controller");

const router = express.Router();

router.use(auth);

router.post("/", controller.create);
router.get("/", controller.list);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

router.post("/:id/invite", controller.invite);
router.patch("/:id/role", controller.updateRole);

module.exports = router;
