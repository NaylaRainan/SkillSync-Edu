const router = require("express").Router();

const MatchmakingController =
require("../controllers/MatchmakingController");

const auth =
require("../middleware/authMiddleware");

router.get(
    "/dashboard",
    auth,
    MatchmakingController.dashboard
);

router.get(
    "/find",
    auth,
    MatchmakingController.findPartner
);

router.get(
    "/:id",
    auth,
    MatchmakingController.detail
);

module.exports = router;