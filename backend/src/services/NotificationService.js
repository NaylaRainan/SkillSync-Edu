const { notifications } = require("../models");

class NotificationService {

    // ==========================================
    // CREATE
    // ==========================================

    async create(data) {

        return await notifications.create({

            user_id: data.user_id,

            title: data.title,

            message: data.message,

            type: data.type,

            is_read: false

        });

    }

    // ==========================================
    // GET MY NOTIFICATION
    // ==========================================

    async getMyNotification(userId) {

        return await notifications.findAll({

            where: {

                user_id: userId

            },

            order: [

                ["createdAt", "DESC"]

            ]

        });

    }

    // ==========================================
    // READ
    // ==========================================

    async markAsRead(id) {

        const notification = await notifications.findByPk(id);

        if (!notification) {

            throw new Error("Notification tidak ditemukan");

        }

        notification.is_read = true;

        await notification.save();

        return notification;

    }

    // ==========================================
    // READ ALL
    // ==========================================

    async markAllRead(userId) {

        await notifications.update(

            {

                is_read: true

            },

            {

                where: {

                    user_id: userId

                }

            }

        );

        return true;

    }

}

module.exports = new NotificationService();