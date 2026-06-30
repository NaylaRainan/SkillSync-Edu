const express = require("express");
const router = express.Router();

const controller = require("../../controllers/QuestionController");
const auth = require("../../middleware/authMiddleware"); 
const { questionValidator } = require("../../validators/questionValidator");

router.use(auth);

router.post("/", questionValidator, (req, res, next) => controller.create(req, res, next));
router.put("/:id", questionValidator, (req, res, next) => controller.update(req, res, next));
router.delete("/:id", (req, res, next) => controller.delete(req, res, next));

module.exports = router;
