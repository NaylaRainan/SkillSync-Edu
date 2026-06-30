    const MatchmakingService = require("../services/MatchmakingService");

    const {
        users,
        user_skills,
        learning_goals,
        availability,
        universities,
        majors,
        skills
    } = require("../models");

    class MatchmakingController {

        // =====================================================
        // GET MATCH RECOMMENDATION
        // =====================================================

        async findPartner(req, res) {

            try {

                const recommendations =
                    await MatchmakingService.getRecommendations(
                        req.user.id
                    );

                return res.json({

                    success: true,
                    total: recommendations.length,
                    data: recommendations

                });

            } catch (err) {

                console.error(err);

                return res.status(500).json({

                    success: false,
                    message: err.message

                });

            }

        }

            // =====================================================
        // DETAIL MATCH
        // =====================================================

        async detail(req,res){

            try{

                const id=req.params.id;

                const candidate=await users.findByPk(id,{

                    include:[

                        {

                            model:user_skills,

                            as:"user_skills",

                            include:[

                                {

                                    model:skills,

                                    as:"skill"

                                }

                            ]

                        },

                        {

                            model:learning_goals,

                            as:"learning_goals",

                            include:[

                                {

                                    model:skills,

                                    as:"skill"

                                }

                            ]

                        },

                        {

                            model:availability,

                            as:"availabilities"

                        },

                        {

                            model:majors,

                            as:"major"

                        },

                        {

                            model:universities,

                            as:"university"

                        }

                    ]

                });

                if(!candidate){

                    return res.status(404).json({

                        success:false,

                        message:"User tidak ditemukan"

                    });

                }

                return res.json({

                    success:true,

                    data:candidate

                });

            }

            catch(err){

                return res.status(500).json({

                    success:false,

                    message:err.message

                });

            }

        }

            // =====================================================
        // DASHBOARD RECOMMENDATION
        // =====================================================

        async dashboard(req,res){

            try{

                const currentUser=req.user.id;

                const user=await users.findByPk(currentUser);

                const totalUsers=await users.count({

                    where:{

                        status:"active"

                    }

                });

                return res.json({

                    success:true,

                    data:{

                        myId:user.id,

                        totalUsers,

                        message:"Klik Cari Partner untuk mendapatkan rekomendasi"

                    }

                });

            }

            catch(err){

                return res.status(500).json({

                    success:false,

                    message:err.message

                });

            }

        }

    }

    module.exports=new MatchmakingController();