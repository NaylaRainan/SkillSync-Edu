class BaseController {
    constructor(service) {
        this.service = service;
    }

    getAll = async (req, res) => {
        try {
            const data = await this.service.getAll();

            res.json({
                success: true,
                data
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    };

    getById = async (req, res) => {
        try {
            const data = await this.service.getById(req.params.id);

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: "Data tidak ditemukan"
                });
            }

            res.json({
                success: true,
                data
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    };

    create = async (req, res) => {
        try {
            const data = await this.service.create(req.body);

            res.status(201).json({
                success: true,
                message: "Data berhasil ditambahkan",
                data
            });
        } catch (err) {
            res.status(400).json({
                success: false,
                message: err.message
            });
        }
    };

    update = async (req, res) => {
        try {
            const data = await this.service.update(req.params.id, req.body);

            res.json({
                success: true,
                message: "Data berhasil diperbarui",
                data
            });
        } catch (err) {
            res.status(400).json({
                success: false,
                message: err.message
            });
        }
    };

    delete = async (req, res) => {
        try {
            await this.service.delete(req.params.id);

            res.json({
                success: true,
                message: "Data berhasil dihapus"
            });
        } catch (err) {
            res.status(400).json({
                success: false,
                message: err.message
            });
        }
    };
}

module.exports = BaseController;