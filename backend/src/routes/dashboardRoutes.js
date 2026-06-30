const express = require("express");
const router = express.Router();

const DashboardController = require("../controllers/DashboardController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, DashboardController.dashboard);

module.exports = router;