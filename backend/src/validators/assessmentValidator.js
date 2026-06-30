const { body } = require("express-validator");

exports.submitAssessmentValidator = [

    body("skill_id")
        .notEmpty()
        .withMessage("Skill wajib dipilih"),

    body("answers")
        .isArray({ min:1 })
        .withMessage("Jawaban wajib dikirim"),

    body("answers.*.question_id")
        .notEmpty()
        .withMessage("Question ID wajib diisi"),

    body("answers.*.answer")
        .isIn(["A","B","C","D"])
        .withMessage("Jawaban harus A/B/C/D")

];