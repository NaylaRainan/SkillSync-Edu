const {
    users,
    universities,
    majors
} = require("../models");

const { Op } = require("sequelize");

class ProfileService {

    async getProfile(userId) {

        return await users.findByPk(userId, {
            include: [
                {
                    model: universities,
                    as: "university",
                    attributes: ["id", "name"]
                },
                {
                    model: majors,
                    as: "major",
                    attributes: ["id", "name"]
                }
            ]
        });

    }

    async updateProfile(userId, data) {

        let universityId = null;
        let majorId = null;

        // ==========================
        // UNIVERSITY
        // ==========================

        if (data.university && data.university.trim() !== "") {

            const universityName = data.university.trim();

            let university = await universities.findOne({
                where: {
                    name: {
                        [Op.iLike]: universityName
                    }
                }
            });

            if (!university) {

                university = await universities.create({
                    name: universityName
                });

            }

            universityId = university.id;

        }

        // ==========================
        // MAJOR
        // ==========================

        if (data.major && data.major.trim() !== "") {

            const majorName = data.major.trim();

            let major = await majors.findOne({
                where: {
                    name: {
                        [Op.iLike]: majorName
                    }
                }
            });

            if (!major) {

                major = await majors.create({
                    name: majorName
                });

            }

            majorId = major.id;

        }

        await users.update({

            name: data.name,
            photo: data.photo,
            bio: data.bio,

            university_id: universityId,
            major_id: majorId,

            entry_year: data.entry_year,
            current_semester: data.current_semester,
            partner_mode: data.partner_mode

        }, {
            where: {
                id: userId
            }
        });

        return await this.getProfile(userId);

    }

}

module.exports = new ProfileService();