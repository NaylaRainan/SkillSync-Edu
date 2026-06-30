const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const categoryAdminRoutes = require("./routes/admin/categoryAdminRoutes");
const skillRoutes = require("./routes/skillRoutes");
const skillAdminRoutes = require("./routes/admin/skillAdminRoutes");
const questionRoutes = require("./routes/questionRoutes");
const questionAdminRoutes = require("./routes/admin/questionAdminRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const matchmakingRoutes = require("./routes/matchmakingRoutes");
const partnerRequestRoutes= require("./routes/partnerRequestRoutes");
const chatRoutes = require("./routes/chatRoutes");
const meetingRoutes = require("./routes/meetingRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const profileRoutes = require("./routes/profileRoutes");
const learningGoalRoutes = require("./routes/learningGoalRoutes");
const availabilityRoutes = require("./routes/availabilityRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/admin/categories", categoryAdminRoutes);
app.use("/api/skill", skillRoutes);
app.use("/api/admin/skill", skillAdminRoutes);
app.use("/api/question", questionRoutes);
app.use("/api/admin/question", questionAdminRoutes);
app.use("/api/assessment", assessmentRoutes);
app.use("/api/matchmaking", matchmakingRoutes);
app.use("/api/partner-request", partnerRequestRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/meeting", meetingRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/notification", notificationRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/learning-goal", learningGoalRoutes);
app.use("/api/availability", availabilityRoutes);

app.get("/", (req, res) => {
    res.json({
        app: "SkillSync API",
        status: "Running"
    });
});

module.exports = app;