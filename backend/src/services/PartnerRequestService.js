const {
    partner_requests,
    partnerships,
    users
} = require("../models");
const NotificationService = require("./NotificationService");

class PartnerRequestService {

    // ==========================================
    // SEND REQUEST
    // ==========================================

    async send(senderId, receiverId, score) {

        if (senderId === receiverId) {
            throw new Error("Tidak bisa mengirim request ke diri sendiri");
        }

        const exist = await partner_requests.findOne({

            where: {

                sender_id: senderId,

                receiver_id: receiverId,

                status: "pending"

            }

        });

        if (exist) {

            throw new Error("Request sudah pernah dikirim");

        }

        return await partner_requests.create({

            sender_id: senderId,

            receiver_id: receiverId,

            compatibility_score: score,

            status: "pending"

        });

        await NotificationService.create({

            user_id:receiverId,

            title:"Partner Request",

            message:"Seseorang ingin menjadi partner belajarmu.",

            type:"request"

        });

        return request;

    }

    // ==========================================
    // ACCEPT REQUEST
    // ==========================================

    async accept(requestId) {

        const request = await partner_requests.findByPk(requestId);

        if (!request)
            throw new Error("Request tidak ditemukan");

        request.status = "accepted";

        await request.save();

        const partnership = await partnerships.create({

            request_id: request.id,

            user_one: request.sender_id,

            user_two: request.receiver_id,

            status: "active"

        });

        await NotificationService.create({

            user_id:request.sender_id,

            title:"Request Diterima",

            message:"Selamat! Partner belajar menerima permintaanmu.",

            type:"accept"

        });

        return partnership;

    }

    // ==========================================
    // REJECT REQUEST
    // ==========================================

    async reject(requestId) {

        const request = await partner_requests.findByPk(requestId);

        if (!request)
            throw new Error("Request tidak ditemukan");

        request.status = "rejected";

        await request.save();

        return request;

    }

    // ==========================================
    // CANCEL REQUEST
    // ==========================================

    async cancel(requestId) {

        const request = await partner_requests.findByPk(requestId);

        if (!request)
            throw new Error("Request tidak ditemukan");

        request.status = "cancelled";

        await request.save();

        return request;

    }

}

module.exports = new PartnerRequestService();