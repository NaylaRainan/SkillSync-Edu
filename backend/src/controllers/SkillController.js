const BaseController = require("./BaseController");
const SkillService = require("../services/SkillService");

class SkillController extends BaseController {

    constructor() {
        super(SkillService);
    }

    async getByCategory(req, res) {

        try {

            const data = await SkillService.getByCategory(req.params.categoryId);

            return this.success(res, data);

        } catch (err) {

            return this.error(res, err);

        }

    }

}

module.exports = new SkillController();