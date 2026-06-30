const BaseService = require("./BaseService");
const models = require("../models");

class SkillService extends BaseService {

    constructor() {
        super(models.skills);
    }

    async getAll() {
        return await this.model.findAll({
            include: [
                {
                    model: models.categories,
                    attributes: ["id", "name", "icon", "color"]
                }
            ],
            order: [["name", "ASC"]]
        });
    }

    async getByCategory(categoryId) {
        return await this.model.findAll({
            where: {
                category_id: categoryId
            },
            order: [["name", "ASC"]]
        });
    }

}

module.exports = new SkillService();