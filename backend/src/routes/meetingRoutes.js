const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const controller = require("../controllers/MeetingController");

router.post("/", auth, controller.create);

router.get("/:partnershipId", auth, controller.list);

module.exports = router;