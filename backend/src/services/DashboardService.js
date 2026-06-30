const {
    users,
    assessment_results,
    learning_goals,
    skills,
    partner_requests,
    partnerships,
    meetings,
    notifications
} = require("../models");

class DashboardService {

    async getDashboard(userId) {

        const user = await users.findByPk(userId);

        const assessment = await assessment_results.findOne({

            where: {
                user_id: userId
            },

            include: [
                {
                    model: skills,
                    as: "skill"
                }
            ],

            order: [["created_at", "DESC"]]

        });

        const goals = await learning_goals.findAll({

            where: {

                user_id: userId,

                status: "active"

            },

            include: [

                {

                    model: skills,

                    as: "skill"

                }

            ]

        });

        const partnership = await partnerships.findOne({

            where: {

                status: "active"

            }

        });

        let meeting = null;

        if (partnership) {

            meeting = await meetings.findOne({

                where: {
                    partnership_id: partnership.id
                },

                order: [
                    ["meeting_date", "ASC"]
                ]

            });

        }

        const notification = await notifications.findAll({

            where: {

                user_id: userId

            },

            limit: 5,

            order: [["created_at", "DESC"]]

        });

        return {

            user,

            assessment,

            goals,

            partnership,

            meeting,

            notifications: notification

        };

    }

}

module.exports = new DashboardService();