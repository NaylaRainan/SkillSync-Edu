const NotificationService =
require("../services/NotificationService");

class NotificationController {

    async myNotification(req,res){

        const data=

        await NotificationService.getMyNotification(

            req.user.id

        );

        res.json({

            success:true,

            data

        });

    }

    async read(req,res){

        const data=

        await NotificationService.markAsRead(

            req.params.id

        );

        res.json({

            success:true,

            data

        });

    }

    async readAll(req,res){

        await NotificationService.markAllRead(

            req.user.id

        );

        res.json({

            success:true,

            message:"Semua notification telah dibaca"

        });

    }

}

module.exports=new NotificationController();