const AssessmentService =
require("../services/AssessmentService");

class AssessmentController {

  async getQuestions(req,res){

    const data = await AssessmentService.getQuestions(
        req.params.categoryId
    );

    res.json({
        success:true,
        data
    });

  }

  async submit(req,res){

    const data =
    await AssessmentService.submit(
      req.user.id,
      req.body
    );

    res.json({
      success:true,
      data
    });

  }

  async result(req,res){

    const data =
    await AssessmentService.result(
      req.params.id
    );

    res.json({
      success:true,
      data
    });

  }

}

module.exports =
new AssessmentController();