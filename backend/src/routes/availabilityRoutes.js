const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const controller = require("../controllers/AvailabilityController");

router.post(
    "/",
    auth,
    controller.save
);

module.exports = router;