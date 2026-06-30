const { Op } = require("sequelize");
const models = require("../models");
const NotificationService = require("./NotificationService");

class MatchmakingService {

    // ======================================================
    // GET RECOMMENDATION
    // ======================================================

    async getRecommendations(currentUserId) {

        // Ambil data user login
        const currentUser = await models.users.findByPk(currentUserId, {
            include: [
                {
                    model: models.user_skills,
                    as: "user_skills",
                    include: [
                        {
                            model: models.skills,
                            as: "skill"
                        }
                    ]
                },
                {
                    model: models.learning_goals,
                    as: "learning_goals",
                    include: [
                        {
                            model: models.skills,
                            as: "skill"
                        }
                    ]
                },
                {
                    model: models.availability,
                    as: "availabilities"
                },
                {
                    model: models.majors,
                    as: "major"
                },
                {
                    model: models.universities,
                    as: "university"
                }
            ]
        });

        if (!currentUser) {
            throw new Error("User tidak ditemukan");
        }

        if(currentUser.learning_goals.length===0){

            throw new Error(
                "Silakan isi Learning Goal terlebih dahulu."
            );

        }

        if(currentUser.availabilities.length===0){

            throw new Error(
                "Silakan isi Availability terlebih dahulu."
            );

        }

        if(currentUser.user_skills.length===0){

            throw new Error(
                "Silakan selesaikan Assessment terlebih dahulu."
            );

        }

        // Ambil kandidat partner
        const candidates = await models.users.findAll({

            where: {

                id: {
                    [Op.ne]: currentUser.id
                },

                status: "active",

                is_looking_partner: true

            },

            include: [

                {
                    model: models.user_skills,
                    as: "user_skills",
                    include: [
                        {
                            model: models.skills,
                            as: "skill"
                        }
                    ]
                },

                {
                    model: models.learning_goals,
                    as: "learning_goals",
                    include: [
                        {
                            model: models.skills,
                            as: "skill"
                        }
                    ]
                },

                {
                    model: models.availability,
                    as: "availabilities"
                },

                {
                    model: models.majors,
                    as: "major"
                },

                {
                    model: models.universities,
                    as: "university"
                }

            ]

        });

        const recommendations = [];

        for (const candidate of candidates) {

            const compatibility = this.computeCompatibility(
                currentUser,
                candidate
            );

            if (compatibility.score >= 25) {

                recommendations.push({

                    user: {

                        id: candidate.id,

                        name: candidate.name,

                        photo: candidate.photo,

                        semester: candidate.current_semester,

                        university: candidate.university
                            ? candidate.university.name
                            : null,

                        major: candidate.major
                            ? candidate.major.name
                            : null

                    },

                    score: compatibility.score,

                    breakdown: compatibility.breakdown,

                    reasons: compatibility.reasons

                });

            }

        }

        recommendations.sort((a, b) => b.score - a.score);

        const topRecommendations = recommendations.slice(0, 5);

        if (topRecommendations.length > 0) {
            await NotificationService.create({
                user_id: currentUser.id,
                title: "Partner Ditemukan",
                message: `Kami menemukan partner belajar yang cocok untukmu.`,
                type: "match"
            });
        }

        return topRecommendations;

    }

    // ======================================================
    // HITUNG TOTAL COMPATIBILITY
    // ======================================================

    computeCompatibility(currentUser, candidate) {

        const skill = this.computeSkillScore(
            currentUser,
            candidate
        );

        const goal = this.computeGoalScore(
            currentUser,
            candidate
        );

        const partnerMode = this.computePartnerModeScore(
            currentUser,
            candidate
        );

        const availability = this.computeAvailabilityScore(
            currentUser,
            candidate
        );

        const context = this.computeContextScore(
            currentUser,
            candidate
        );

        console.log("====================================");
        console.log("Candidate :", candidate.name);
        console.log("Skill      :", skill.score);
        console.log("Goal       :", goal.score);
        console.log("Partner    :", partnerMode.score);
        console.log("Availability:", availability.score);
        console.log("Context    :", context.score);

        const score =
            skill.score +
            goal.score +
            partnerMode.score +
            availability.score +
            context.score;
        
        console.log("TOTAL :", score);
        console.log("====================================");

        return {

            score: Math.min(100, Math.round(score)),

            breakdown: {

                skill: skill.score,

                goal: goal.score,

                partnerMode: partnerMode.score,

                availability: availability.score,

                context: context.score

            },

            reasons: this.generateReasons({

                skill,

                goal,

                partnerMode,

                availability,

                context

            })

        };

    }

        // ======================================================
    // SKILL SCORE (40 POINT)
    // ======================================================

    computeSkillScore(currentUser, candidate) {

    let score = 0;
    const reasons = [];

    const levelRank = {
        beginner: 1,
        basic: 2,
        intermediate: 3,
        advanced: 4,
        expert: 5
    };

    const mySkills = currentUser.user_skills || [];
    const candidateSkills = candidate.user_skills || [];

    mySkills.forEach(mySkill => {

        candidateSkills.forEach(theirSkill => {

            // hanya bandingkan skill yang sama
            if (mySkill.skill_id !== theirSkill.skill_id) return;

            const myLevel = levelRank[mySkill.level] || 1;
            const theirLevel = levelRank[theirSkill.level] || 1;

            const diff = theirLevel - myLevel;

            // Candidate lebih jago → mentor
            if (diff >= 2) {

                score += 20;

                reasons.push(
                    `${candidate.name} dapat membimbingmu dalam ${theirSkill.skill.name}`
                );

            }

            // Candidate sedikit lebih jago
            else if (diff === 1) {

                score += 15;

                reasons.push(
                    `${candidate.name} memiliki kemampuan ${theirSkill.skill.name} lebih tinggi`
                );

            }

            // Level sama → study buddy
            else if (diff === 0) {

                score += 8;

                reasons.push(
                    `Kalian memiliki kemampuan ${theirSkill.skill.name} yang setara`
                );

            }

            // Kamu lebih jago → kamu mentor
            else if (diff <= -2) {

                score += 12;

                reasons.push(
                    `Kamu dapat membimbing ${candidate.name} dalam ${mySkill.skill.name}`
                );

            }

            else {

                score += 6;

                reasons.push(
                    `Kalian dapat saling berdiskusi mengenai ${mySkill.skill.name}`
                );

            }

        });

    });

    return {

        score: Math.min(score, 40),

        reasons

    };

}

    // ======================================================
    // LEARNING GOAL SCORE (20 POINT)
    // ======================================================

    computeGoalScore(currentUser, candidate) {

        let score = 0;

        const reasons = [];

        const myGoals = currentUser.learning_goals || [];
        const candidateGoals = candidate.learning_goals || [];

        myGoals.forEach(myGoal => {

            candidateGoals.forEach(theirGoal => {

                if (myGoal.skill_id === theirGoal.skill_id) {

                    score += 5;

                    reasons.push(
                        `Sama-sama ingin mempelajari ${myGoal.skill.name}`
                    );

                }

            });

        });

        return {

            score: Math.min(score,20),

            reasons

        };

    }

    // ======================================================
    // PARTNER MODE SCORE (15 POINT)
    // ======================================================

    computePartnerModeScore(currentUser,candidate){

        let score=0;

        const reasons=[];

        const me=currentUser.partner_mode;

        const him=candidate.partner_mode;

        // mentor -> learner

        if(me==="mentor" && him==="learner"){

            score=15;

            reasons.push(
                "Kamu dapat menjadi mentor bagi partner ini"
            );

        }

        else if(me==="learner" && him==="mentor"){

            score=15;

            reasons.push(
                "Partner ini dapat menjadi mentor untukmu"
            );

        }

        else if(me==="study_buddy" && him==="study_buddy"){

            score=15;

            reasons.push(
                "Kalian sama-sama mencari Study Buddy"
            );

        }

        else if(me==="flexible" || him==="flexible"){

            score=10;

            reasons.push(
                "Salah satu partner bersifat fleksibel"
            );

        }

        return{

            score,

            reasons

        };

    }

        // ======================================================
    // AVAILABILITY SCORE (15 POINT)
    // ======================================================

    computeAvailabilityScore(currentUser, candidate) {

        let score = 0;
        const reasons = [];

        const myAvailability = currentUser.availabilities || [];
        const candidateAvailability = candidate.availabilities || [];

        myAvailability.forEach(myTime => {

            candidateAvailability.forEach(theirTime => {

                if (myTime.day !== theirTime.day) return;

                if (
                    myTime.start_time <= theirTime.end_time &&
                    theirTime.start_time <= myTime.end_time
                ) {

                    score += 5;

                    reasons.push(
                        `Sama-sama tersedia pada ${myTime.day.toUpperCase()}`
                    );

                }

            });

        });

        return {
            score: Math.min(score, 15),
            reasons
        };

    }

    // ======================================================
    // CONTEXT SCORE (10 POINT)
    // ======================================================

    computeContextScore(currentUser, candidate) {

        let score = 0;
        const reasons = [];

        // Universitas
        if (
            currentUser.university &&
            candidate.university &&
            currentUser.university.name === candidate.university.name
        ) {

            score += 4;

            reasons.push(
                "Berasal dari universitas yang sama"
            );

        }

        // Jurusan
        if (
            currentUser.major &&
            candidate.major &&
            currentUser.major.name === candidate.major.name
        ) {

            score += 3;

            reasons.push(
                "Jurusan yang sama"
            );

        }

        // Semester
        if (
            Math.abs(
                currentUser.current_semester -
                candidate.current_semester
            ) <= 2
        ) {

            score += 3;

            reasons.push(
                "Semester berdekatan"
            );

        }

        return {

            score,

            reasons

        };

    }

    // ======================================================
    // GENERATE REASONS
    // ======================================================

    generateReasons(result){

        return [

            ...(result.skill?.reasons || []),
            ...(result.goal?.reasons || []),
            ...(result.partnerMode?.reasons || []),
            ...(result.availability?.reasons || []),
            ...(result.context?.reasons || [])

        ];

    }

    // ======================================================
    // LABEL
    // ======================================================

    getLabel(score){

        if(score>=80){

            return{
                label:"Excellent Match",
                color:"green"
            }

        }

        if(score>=60){

            return{
                label:"Good Match",
                color:"blue"
            }

        }

        if(score>=40){

            return{
                label:"Fair Match",
                color:"orange"
            }

        }

        return{

            label:"Low Match",

            color:"gray"

        }

    }

}

module.exports = new MatchmakingService();