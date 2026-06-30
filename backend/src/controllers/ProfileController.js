const ProfileService = require("../services/ProfileService");

class ProfileController {

    async getProfile(req, res) {

        const profile = await ProfileService.getProfile(req.user.id);

        return res.json({

            success: true,

            data: profile

        });

    }

    async updateProfile(req, res) {

        const profile = await ProfileService.updateProfile(

            req.user.id,

            req.body

        );

        return res.json({

            success: true,

            message: "Profile Updated",

            data: profile

        });

    }

    async getUserById(req, res) {

        const user = await users.findByPk(req.params.id, {

            include: [
                {
                    model: user_skills,
                    as: "user_skills",
                    include: [{
                        model: skills,
                        as: "skill"
                    }]
                },
                {
                    model: assessment_results,
                    as: "assessment_results",
                    include: [{
                        model: skills,
                        as: "skill"
                    }]
                },
                {
                    model: universities,
                    as: "university"
                },
                {
                    model: majors,
                    as: "major"
                }
            ]

        });

        res.json({
            success: true,
            data: user
        });

    }

}

module.exports = new ProfileController(); 