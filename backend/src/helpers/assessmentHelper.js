function calculateScore(totalQuestion, correctAnswer) {

    if (totalQuestion === 0) return 0;

    return Math.round((correctAnswer / totalQuestion) * 100);

}

function calculateLevel(score){

    if(score <=20){

        return "beginner";

    }

    if(score <=40){

        return "basic";

    }

    if(score <=60){

        return "intermediate";

    }

    if(score <=80){

        return "advanced";

    }

    return "expert";

}

module.exports={

    calculateScore,

    calculateLevel

};