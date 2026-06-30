const PartnerRequestService =
require("../services/PartnerRequestService");

const {

partner_requests,
users

}=require("../models");

class PartnerRequestController{

    // ===========================
    // SEND
    // ===========================

    async send(req,res){

        try{

            const sender=req.user.id;

            const{

                receiver_id,

                compatibility_score

            }=req.body;

            const data=
            await PartnerRequestService.send(

                sender,

                receiver_id,

                compatibility_score

            );

            res.json({

                success:true,

                message:"Request berhasil dikirim",

                data

            });

        }

        catch(err){

            res.status(400).json({

                success:false,

                message:err.message

            });

        }

    }

        async accept(req,res){

        try{

            const data=

            await PartnerRequestService.accept(

                req.params.id

            );

            res.json({

                success:true,

                message:"Partner berhasil dibuat",

                data

            });

        }

        catch(err){

            res.status(400).json({

                success:false,

                message:err.message

            });

        }

    }

        async reject(req,res){

        try{

            const data=

            await PartnerRequestService.reject(

                req.params.id

            );

            res.json({

                success:true,

                message:"Request ditolak",

                data

            });

        }

        catch(err){

            res.status(400).json({

                success:false,

                message:err.message

            });

        }

    }

        async incoming(req,res){

        const list=

        await partner_requests.findAll({

            where:{

                receiver_id:req.user.id,

                status:"pending"

            },

            include:[

                {

                    model:users,

                    as:"sender"

                }

            ]

        });

        res.json({

            success:true,

            data:list

        });

    }

}

module.exports=new PartnerRequestController();