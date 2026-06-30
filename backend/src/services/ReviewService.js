const { reviews, users, partnerships } = require("../models");
const NotificationService = require("./NotificationService"); 

class ReviewService {

    // ==============================
    // CREATE REVIEW
    // ==============================
    async create(data) {

        const partnership = await partnerships.findByPk(data.partnership_id);

        if (!partnership) {
            throw new Error("Partnership tidak ditemukan");
        }

        const exist = await reviews.findOne({
            where: {
                partnership_id: data.partnership_id,
                reviewer_id: data.reviewer_id
            }
        });

        if (exist) {
            throw new Error("Kamu sudah memberikan review");
        }

        const newReview = await reviews.create(data);
        const partnerId = partnership.user_one === data.reviewer_id
            ? partnership.user_two
            : partnership.user_one;
        await NotificationService.create({
            user_id: partnerId,
            title: "Review Baru",
            message: "Partner memberikan penilaian untukmu.",
            type: "review"
        });

        return newReview;
    }

    // ==============================
    // GET REVIEW BY PARTNERSHIP
    // ==============================
    async getByPartnership(partnershipId) {

        return await reviews.findAll({
            where: {
                partnership_id: partnershipId
            },
            include: [
                {
                    model: users,
                    as: "reviewer",
                    attributes: [
                        "id",
                        "name",
                        "photo"
                    ]
                }
            ]
        });
    }

    // ==============================
    // USER RATING
    // ==============================
    async getUserRating(userId) {

        const partnershipList = await partnerships.findAll({
            where: {
                status: "active"
            }
        });

        const ids = partnershipList
            .filter(p => p.user_one === userId || p.user_two === userId)
            .map(p => p.id);

        const reviewList = await reviews.findAll({
            where: {
                partnership_id: ids
            }
        });

        if (reviewList.length === 0) {
            return {
                average: 0,
                total: 0
            };
        }

        const totalScore = reviewList.reduce(
            (sum, item) => sum + item.rating,
            0
        );

        return {
            average: Number(
                (totalScore / reviewList.length).toFixed(1)
            ),
            total: reviewList.length
        };
    }
}

module.exports = new ReviewService();
