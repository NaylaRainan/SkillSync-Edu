const ReviewService =
require("../services/ReviewService");

class ReviewController {

    // ======================
    // CREATE REVIEW
    // ======================

    async create(req,res){

        try{

            const review=

            await ReviewService.create({

                partnership_id:req.body.partnership_id,

                reviewer_id:req.user.id,

                rating:req.body.rating,

                comment:req.body.comment

            });

            res.json({

                success:true,

                message:"Review berhasil dikirim",

                data:review

            });

        }

        catch(err){

            res.status(400).json({

                success:false,

                message:err.message

            });

        }

    }

    // ======================
    // REVIEW LIST
    // ======================

    async list(req,res){

        const data=

        await ReviewService.getByPartnership(

            req.params.partnershipId

        );

        res.json({

            success:true,

            data

        });

    }

    // ======================
    // USER RATING
    // ======================

    async rating(req,res){

        const data=

        await ReviewService.getUserRating(

            req.params.userId

        );

        res.json({

            success:true,

            data

        });

    }

}

module.exports=new ReviewController();