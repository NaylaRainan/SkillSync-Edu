import { createRouter, createWebHistory } from "vue-router";

import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Dashboard from "../views/Dashboard.vue";
import Assessment from "../views/Assessment.vue"
import Quiz from "../views/Quiz.vue"
import Result from "../views/Result.vue"
import MatchRecommendation from "../views/MatchRecommendation.vue";
import PartnerRequests from "../views/PartnerRequests.vue";
import Workspace from "../views/Workspace.vue";
import LearningGoal from "../views/LearningGoal.vue";
import Availability from "../views/Availability.vue";

const routes = [

{
path:"/",

redirect:"/login"

},

{

path:"/login",

component:Login

},

{

path:"/register",

component:Register

},

{
    path: "/dashboard",
    component: Dashboard,
    meta: {
        requiresAuth: true
    }
},
{
    path: "/profile",
    component: () => import("../views/Profile.vue")
},
{
path:"/assessment",

component:Assessment

},

{
    path:"/quiz/:categoryId",
    name:"Quiz",
    component:()=>import("../views/Quiz.vue"),
    meta:{
        requiresAuth:true
    }
},

{
    path:"/result/:id",
    component:()=>import("../views/Result.vue"),
    meta:{
        requiresAuth:true
    }
},
{
    path: "/recommendation",
    component: MatchRecommendation
},
{
    path:"/partner-request",
    component:PartnerRequests
},
{
    path:"/workspace/:id",
    component:Workspace
},
{
    path: "/learning-goal",
    component: LearningGoal
},
{
    path: "/availability",
    component: Availability
},
{
    path: "/matchmaking",
    component: MatchRecommendation
},

];

const router=createRouter({

history:createWebHistory(),

routes

});

export default router;