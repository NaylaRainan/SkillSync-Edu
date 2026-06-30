import api from "./api";

export default{

    getQuestions(categoryId){

        return api.get(
            `/assessment/questions/${categoryId}`
        );

    },

    submit(data){

        return api.post(
            "/assessment/submit",
            data
        );

    },

    getResult(id){

        return api.get(
            `/assessment/result/${id}`
        );

    }

}