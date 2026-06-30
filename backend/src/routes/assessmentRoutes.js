const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/AssessmentController");

const {
    submitAssessmentValidator
} = require("../validators/assessmentValidator");

router.use(auth);

// Ambil soal berdasarkan kategori
router.get(
    "/questions/:categoryId",
    controller.getQuestions
);

// Submit jawaban assessment
router.post(
    "/submit",
    submitAssessmentValidator,
    controller.submit
);

// Lihat hasil assessment
router.get(
    "/result/:id",
    controller.result
);

module.exports = router;