const BaseService = require("./BaseService");
const models = require("../models");

class QuestionService extends BaseService {

    constructor() {
        super(models.questions);
    }

    async getBySkillAdmin(skillId) {

        return await this.model.findAll({

            where: {
                skill_id: skillId
            },

            order: [
                ["createdAt", "ASC"]
            ]

        });

    }

    async getAssessmentQuestions(skillId) {

        return await this.model.findAll({

            where: {
                skill_id: skillId
            },

            attributes: {

                exclude: [
                    "correct_answer",
                    "createdAt",
                    "updatedAt"
                ]

            },

            order: [
                ["createdAt", "ASC"]
            ]

        });

    }

}

module.exports = new QuestionService();