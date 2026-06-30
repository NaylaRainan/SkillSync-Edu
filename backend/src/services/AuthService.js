const bcrypt = require("bcryptjs");
const models = require("../models");
const { generateToken } = require("../utils/jwt");

const User = models.users;

class AuthService {

    async register(data) {

        const exist = await User.findOne({
            where: {
                email: data.email
            }
        });

        if (exist) {
            throw new Error("Email sudah digunakan");
        }

        const password = await bcrypt.hash(data.password, 10);

        const user = await User.create({

            name: data.name,

            email: data.email,

            password,

            university_id: null,

            major_id: null,

            entry_year: data.entry_year ?? 1,

            current_semester: data.current_semester ?? 1,

            partner_mode: data.partner_mode ?? "flexible"

        });

        const response = user.toJSON();

        delete response.password;

        return user;

    }

    async login(email, password) {

        const user = await User.findOne({
            where: { email }
        });

        if (!user) {
            throw new Error("Email tidak ditemukan");
        }

        const valid = await bcrypt.compare(
            password,
            user.password
        );

        if (!valid) {
            throw new Error("Password salah");
        }

        const token = generateToken(user);

        const response = user.toJSON();

        delete response.password;

        return {
            token,
            user: response
        };
    }

    async me(id){

        const user = await User.findByPk(id);

        const data = user.toJSON();

        delete data.password;

        return data;

    }

    async updateProfile(id,data){

        const user = await User.findByPk(id);

        if(!user){

            throw new Error("User tidak ditemukan");

        }

        await user.update({

            name:data.name,

            bio:data.bio,

            photo:data.photo,

            university_id:data.university_id,

            major_id:data.major_id,

            entry_year:data.entry_year,

            current_semester:data.current_semester,

            partner_mode:data.partner_mode

        });

        const response=user.toJSON();

        delete response.password;

        return response;

    }

    async changePassword(id,oldPassword,newPassword){

        const user=await User.findByPk(id);

        const valid=await bcrypt.compare(
            oldPassword,
            user.password
        );

        if(!valid){

            throw new Error("Password lama salah");

        }

        user.password=await bcrypt.hash(
            newPassword,
            10
        );

        await user.save();

        return true;

    }
}

module.exports = new AuthService();