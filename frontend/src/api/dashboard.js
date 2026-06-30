import axios from "./api";

export default {

    getDashboard() {
        return axios.get("/dashboard");
    }

}