import axios from "./api";

export default {

    save(data){

        return axios.post(
            "/availability",
            data
        );

    }

}