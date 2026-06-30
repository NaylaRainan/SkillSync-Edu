const DashboardService = require("../services/DashboardService");

class DashboardController {

    async dashboard(req, res) {

        console.log("=== MASUK DASHBOARD ===");

        try {

            console.log("LOGIN USER:", req.user);

            const data = await DashboardService.getDashboard(req.user.id);

            console.log("DASHBOARD:", data);

            return res.json({
                success: true,
                data
            });

        } catch (err) {

            console.error(err);

            return res.status(500).json({
                success: false,
                message: err.message
            });

        }

    }

}

module.exports = new DashboardController();