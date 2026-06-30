const { chats } = require("../models");

class ChatService {

    async sendMessage(data) {

        return await chats.create({

            partnership_id: data.partnership_id,

            sender_id: data.sender_id,

            message: data.message

        });

    }

    async getMessages(partnershipId) {

        return await chats.findAll({

            where: {

                partnership_id: partnershipId

            },

            order: [

                ["createdAt", "ASC"]

            ]

        });

    }

}

module.exports = new ChatService();