const MeetingService = require("../services/MeetingService");

class MeetingController {

    async create(req, res) {

        const meeting = await MeetingService.create({

            partnership_id: req.body.partnership_id,

            title: req.body.title,

            meeting_date: req.body.meeting_date,

            meeting_link: req.body.meeting_link

        });

        res.json({

            success: true,

            data: meeting

        });

    }

    async list(req, res) {

        const data = await MeetingService.list(

            req.params.partnershipId

        );

        res.json({

            success: true,

            data

        });

    }

}

module.exports = new MeetingController();