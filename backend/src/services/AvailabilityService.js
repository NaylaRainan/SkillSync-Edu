const { availability } = require("../models");

class AvailabilityService {

    async save(userId, body) {

        // hapus jadwal lama
        await availability.destroy({
            where: {
                user_id: userId
            }
        });

        const convert = {
            Monday: "mon",
            Tuesday: "tue",
            Wednesday: "wed",
            Thursday: "thu",
            Friday: "fri",
            Saturday: "sat",
            Sunday: "sun"
        };

        const rows = [];

        for (const day in convert) {

            const value = body[day];

            if (!value) continue;

            let start = "";
            let end = "";

            switch (value) {

                case "Morning":
                    start = "08:00";
                    end = "12:00";
                    break;

                case "Afternoon":
                    start = "13:00";
                    end = "17:00";
                    break;

                case "Evening":
                    start = "18:00";
                    end = "22:00";
                    break;

                case "Flexible":
                    start = "08:00";
                    end = "22:00";
                    break;

                default:
                    continue;

            }

            rows.push({

                user_id: userId,

                day: convert[day],

                start_time: start,

                end_time: end

            });

        }

        if (rows.length > 0) {

            await availability.bulkCreate(rows);

        }

        return rows;

    }

}

module.exports = new AvailabilityService();