const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const ChatController = require("../controllers/ChatController");

router.post(

    "/",

    auth,

    ChatController.send

);

router.get(

    "/:partnershipId",

    auth,

    ChatController.history

);

module.exports = router;