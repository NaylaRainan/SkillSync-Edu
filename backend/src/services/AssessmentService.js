const {
    questions,
    skills,
    assessment_results,
    user_skills
} = require("../models");

class AssessmentService {

    async getQuestions(categoryId) {

        return await questions.findAll({

            include: [{
                model: skills,
                as: "skill",
                where: {
                    category_id: categoryId
                },
                attributes: ["id"]
            }],

            attributes: [
                "id",
                "question",
                "option_a",
                "option_b",
                "option_c",
                "option_d"
            ]

        });

    }

    async submit(userId, payload) {

        const ids = payload.answers.map(a => a.question_id);

        const allQuestions = await questions.findAll({
            where: {
                id: ids
            }
        });

        let correct = 0;
        let skillId = null;

        payload.answers.forEach(answer => {

            const question = allQuestions.find(
                q => q.id === answer.question_id
            );

            if (!question) return;

            skillId = question.skill_id;

            if (question.correct_answer === answer.answer) {
                correct++;
            }

        });

        const totalQuestion = allQuestions.length;
        const wrong = totalQuestion - correct;

        const score = Math.round(
            (correct / totalQuestion) * 100
        );

        let level = "beginner";

        if (score >= 40) level = "basic";
        if (score >= 60) level = "intermediate";
        if (score >= 80) level = "advanced";
        if (score >= 90) level = "expert";

        const result = await assessment_results.create({

            user_id: userId,

            skill_id: skillId,

            total_question: totalQuestion,

            correct_answer: correct,

            score,

            level,

            duration: 0

        });

        const existingSkill = await user_skills.findOne({

            where: {

                user_id: userId,

                skill_id: skillId

            }

        });

        if(existingSkill){

            await existingSkill.update({

                score,

                level,

                last_assessment:new Date()

            });

        }else{

            await user_skills.create({

                user_id:userId,

                skill_id:skillId,

                score,

                level,

                last_assessment:new Date()

            });

        }

        return {

            id: result.id,

            score,

            level,

            correct,

            wrong,

            total_question: totalQuestion

        };

    }

    async result(id) {

        return await assessment_results.findByPk(id, {

            include: [
                {
                    model: skills,
                    as: "skill",
                    attributes: [
                        "id",
                        "name"
                    ]
                }
            ]

        });

    }

}

module.exports = new AssessmentService();