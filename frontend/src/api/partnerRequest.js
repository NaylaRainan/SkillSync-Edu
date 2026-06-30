import axios from "./api";

export default {

    getInbox() {
        return axios.get("/partner-request/inbox");
    },

    send(receiverId) {
        return axios.post("/partner-request/send", {
            receiver_id: receiverId
        });
    },

    accept(requestId) {
        return axios.put(`/partner-request/${requestId}/accept`);
    },

    reject(requestId) {
        return axios.put(`/partner-request/${requestId}/reject`);
    }

}