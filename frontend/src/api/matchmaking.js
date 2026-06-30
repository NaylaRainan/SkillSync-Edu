import axios from "./api";

export default {

    getRecommendations() {
        return axios.get("/matchmaking/find");
    },

    sendRequest(receiverId) {
        return axios.post("/partner-request/send", {
            receiver_id: receiverId
        });
    }

}