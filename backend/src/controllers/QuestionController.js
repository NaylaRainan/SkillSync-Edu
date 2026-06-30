const BaseController = require("./BaseController");
const QuestionService = require("../services/QuestionService");

class QuestionController extends BaseController {

    constructor() {

        super(QuestionService);

    }

    async getBySkill(req,res){

        try{

            const data = await QuestionService.getBySkill(req.params.skillId);

            return this.success(res,data);

        }catch(err){

            return this.error(res,err);

        }

    }

}

module.exports = new QuestionController();