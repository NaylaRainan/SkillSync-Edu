const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const controller = require("../controllers/LearningGoalController");

router.post(
    "/",
    auth,
    controller.save
);

module.exports = router;