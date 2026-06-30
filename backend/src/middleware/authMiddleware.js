const jwt = require("jsonwebtoken");
const models = require("../models");

const User = models.users;

const authMiddleware = async (req, res, next) => {
    try {

        const header = req.headers.authorization;

        if (!header) {
            return res.status(401).json({
                success: false,
                message: "Token tidak ditemukan"
            });
        }

        const token = header.replace("Bearer ", "");

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findByPk(decoded.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User tidak ditemukan"
            });
        }

        req.user = user;

        next();

    } catch (err) {

        return res.status(401).json({
            success: false,
            message: "Token tidak valid"
        });

    }
};

module.exports = authMiddleware;