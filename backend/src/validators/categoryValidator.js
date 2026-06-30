const { body } = require("express-validator");

exports.createCategoryValidator = [
    body("name")
        .notEmpty()
        .withMessage("Nama kategori wajib diisi")
        .isLength({ max: 100 })
        .withMessage("Nama kategori maksimal 100 karakter"),

    body("icon")
        .optional()
        .isString(),

    body("color")
        .optional()
        .isLength({ max: 20 })
];