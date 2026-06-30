const express = require("express");

const router = express.Router();

const controller = require("../controllers/SkillController");

router.get("/", controller.getAll);

router.get("/", controller.getAll);
router.get("/category/:categoryId", controller.getByCategory);
router.get("/:id", controller.getById);

module.exports = router;