const { meetings, partnerships } = require("../models"); // STEP 5: Tambahkan partnerships di sini
const NotificationService = require("./NotificationService"); // STEP 5: Impor NotificationService

class MeetingService {

    async create(data) {
        const meeting = await meetings.create(data);

        const partnership = await partnerships.findByPk(data.partnership_id);

        if (partnership) {
            const partnerId = partnership.user_one === data.created_by
                ? partnership.user_two
                : partnership.user_one;

            await NotificationService.create({
                user_id: partnerId,
                title: "Meeting Baru",
                message: "Partner menjadwalkan sesi belajar.",
                type: "meeting"
            });
        }

        return meeting;
    }

    async list(partnershipId) {
        return await meetings.findAll({
            where: {
                partnership_id: partnershipId
            },
            order: [
                ["meeting_date", "ASC"]
            ]
        });
    }
}

module.exports = new MeetingService();
