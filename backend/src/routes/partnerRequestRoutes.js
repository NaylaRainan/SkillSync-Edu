const router=require("express").Router();

const auth=
require("../middleware/authMiddleware");

const controller=
require("../controllers/PartnerRequestController");

router.post(
"/send",
auth,
controller.send
);

router.put(
"/accept/:id",
auth,
controller.accept
);

router.put(
"/reject/:id",
auth,
controller.reject
);

router.get(
"/incoming",
auth,
controller.incoming
);

module.exports=router;