const LearningGoalService = require("../services/LearningGoalService");

class LearningGoalController {

    async save(req,res){

        try{

            const data = await LearningGoalService.save(
                req.user.id,
                req.body
            );

            res.json({
                success:true,
                data
            });

        }catch(err){

            res.status(400).json({
                success:false,
                message:err.message
            });

        }

    }

}

module.exports = new LearningGoalController();