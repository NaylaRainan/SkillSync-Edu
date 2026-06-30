const AuthService = require("../services/AuthService");

class AuthController {

    async register(req, res) {

        try {

            const user =
                await AuthService.register(req.body);

            res.status(201).json({

                success: true,

                message: "Register berhasil",

                data: user

            });

        } catch (err) {

            res.status(400).json({

                success: false,

                message: err.message

            });

        }

    }

    async login(req, res) {

        try {

            const result =
                await AuthService.login(
                    req.body.email,
                    req.body.password
                );

            res.json({

                success: true,

                token: result.token,

                user: result.user

            });

        } catch (err) {

            res.status(401).json({

                success: false,

                message: err.message

            });

        }

    }

    async me(req,res){

        const data=
        await AuthService.me(req.user.id);

        res.json({

            success:true,

            data

        });

    }

    async updateProfile(req,res){

        try{

            const data=
            await AuthService.updateProfile(
                req.user.id,
                req.body
            );

            res.json({

                success:true,

                message:"Profile berhasil diperbarui",

                data

            });

        }catch(err){

            res.status(400).json({

                success:false,

                message:err.message

            });

        }

    }

    async changePassword(req,res){

        try{

            await AuthService.changePassword(

                req.user.id,

                req.body.oldPassword,

                req.body.newPassword

            );

            res.json({

                success:true,

                message:"Password berhasil diubah"

            });

        }catch(err){

            res.status(400).json({

                success:false,

                message:err.message

            });

        }

    }

}

module.exports = new AuthController();