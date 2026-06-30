const router = require("express").Router();

const ProfileController = require("../controllers/ProfileController");

const auth = require("../middleware/authMiddleware");

router.get(

    "/",

    auth,

    ProfileController.getProfile

);

router.put(

    "/",

    auth,

    ProfileController.updateProfile

);

router.get(
    "/:id",
    auth,
    ProfileController.getUserById
);

module.exports = router;