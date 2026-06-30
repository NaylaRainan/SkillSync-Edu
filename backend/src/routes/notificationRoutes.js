const router=require("express").Router();

const auth=
require("../middleware/authMiddleware");

const controller=
require("../controllers/NotificationController");

router.get(
"/",
auth,
controller.myNotification
);

router.put(
"/read/:id",
auth,
controller.read
);

router.put(
"/read-all",
auth,
controller.readAll
);

module.exports=router;