const BaseService = require("./BaseService");
const models = require("../models");

class CategoryService extends BaseService {
    constructor() {
        super(models.categories);
    }

    async getAll() {
        return await this.model.findAll({
            order: [["name", "ASC"]]
        });
    }
}

module.exports = new CategoryService();