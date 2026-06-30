const router=require("express").Router();

const auth=
require("../middleware/authMiddleware");

const controller=
require("../controllers/ReviewController");

router.post(
"/",
auth,
controller.create
);

router.get(
"/partnership/:partnershipId",
auth,
controller.list
);

router.get(
"/rating/:userId",
auth,
controller.rating
);

module.exports=router;