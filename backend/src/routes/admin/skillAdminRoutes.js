const express = require("express");
const router = express.Router();

const controller = require("../../controllers/SkillController");
const auth = require("../../middleware/authMiddleware"); 
const { skillValidator } = require("../../validators/skillValidator");

router.use(auth);

router.post("/", skillValidator, (req, res, next) => controller.create(req, res, next));
router.put("/:id", skillValidator, (req, res, next) => controller.update(req, res, next));
router.delete("/:id", (req, res, next) => controller.delete(req, res, next));

module.exports = router;
