const ChatService = require("../services/ChatService");

class ChatController {

    async send(req, res) {

        try {

            const data = await ChatService.sendMessage({

                partnership_id: req.body.partnership_id,

                sender_id: req.user.id,

                message: req.body.message

            });

            res.json({

                success: true,

                data

            });

        }

        catch (err) {

            res.status(400).json({

                success: false,

                message: err.message

            });

        }

    }

    async history(req, res) {

        const data = await ChatService.getMessages(

            req.params.partnershipId

        );

        res.json({

            success: true,

            data

        });

    }

}

module.exports = new ChatController();