import api from "./api";

export default {

    getProfile() {
        return api.get("/profile");
    },

    updateProfile(data) {
        return api.put("/profile", data);
    },

    getUser(id){
        return api.get(`/profile/${id}`);
    }

}