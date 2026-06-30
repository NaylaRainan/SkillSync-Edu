class BaseService {
    constructor(model) {
        this.model = model;
    }

    async getAll(options = {}) {
        return await this.model.findAll(options);
    }

    async getById(id, options = {}) {
        return await this.model.findByPk(id, options);
    }

    async create(data) {
        return await this.model.create(data);
    }

    async update(id, data) {
        const item = await this.model.findByPk(id);

        if (!item) {
            throw new Error("Data tidak ditemukan");
        }

        await item.update(data);

        return item;
    }

    async delete(id) {
        const item = await this.model.findByPk(id);

        if (!item) {
            throw new Error("Data tidak ditemukan");
        }

        await item.destroy();

        return true;
    }
}

module.exports = BaseService;