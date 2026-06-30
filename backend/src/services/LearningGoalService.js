const { learning_goals, skills } = require("../models");

class LearningGoalService {

    async save(userId, body) {

        const skill = await skills.findOne({
            where: {
                name: body.skill
            }
        });

        if (!skill)
            throw new Error("Skill tidak ditemukan");

        const exist = await learning_goals.findOne({
            where: {
                user_id: userId,
                skill_id: skill.id
            }
        });

        if (exist) {

            exist.priority = body.priority;
            exist.target_date = body.deadline;

            await exist.save();

            return exist;
        }

        return await learning_goals.create({

            user_id: userId,

            skill_id: skill.id,

            priority: body.priority,

            target_date: body.deadline

        });

    }

}

module.exports = new LearningGoalService();