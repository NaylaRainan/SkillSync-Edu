const express = require("express");

const router = express.Router();

const controller = require("../../controllers/CategoryController");
const auth = require("../../middleware/authMiddleware");
const { createCategoryValidator } = require("../../validators/categoryValidator");

router.use(auth);

router.post(
    "/",
    createCategoryValidator,
    controller.create
);

router.put(
    "/:id",
    createCategoryValidator,
    controller.update
);

router.delete(
    "/:id",
    controller.delete
);

module.exports = router;