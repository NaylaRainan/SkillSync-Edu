const AvailabilityService = require("../services/AvailabilityService");

class AvailabilityController {

    async save(req,res){

        try{

            const data = await AvailabilityService.save(
                req.user.id,
                req.body
            );

            res.json({

                success:true,

                data

            });

        }catch(err){

            res.status(400).json({

                success:false,

                message:err.message

            });

        }

    }

}

module.exports = new AvailabilityController();