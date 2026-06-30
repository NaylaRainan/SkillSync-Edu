const { body } = require("express-validator");

exports.skillValidator = [

    body("category_id")
        .notEmpty()
        .withMessage("Kategori wajib dipilih"),

    body("name")
        .notEmpty()
        .withMessage("Nama skill wajib diisi")
        .isLength({ max: 100 }),

    body("difficulty")
        .isIn([
            "beginner",
            "intermediate",
            "advanced"
        ])
];