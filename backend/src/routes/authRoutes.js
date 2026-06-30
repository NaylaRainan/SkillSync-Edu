const express = require("express");

const router = express.Router();

const AuthController = require("../controllers/AuthController");
const auth = require("../middleware/authMiddleware");

router.post("/register", AuthController.register);

router.post("/login", AuthController.login);

router.get("/me", auth, AuthController.me);

router.put("/profile", auth, AuthController.updateProfile);

router.put("/change-password", auth, AuthController.changePassword);

module.exports = router;