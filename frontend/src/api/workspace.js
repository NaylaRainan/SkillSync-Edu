import axios from "./api";

export default {

    getWorkspace(id){
        return axios.get(`/workspace/${id}`);
    },

    updateProgress(data){
        return axios.post("/workspace/progress",data);
    },

    createMeeting(data){
        return axios.post("/workspace/meeting",data);
    },

    createNote(data){
        return axios.post("/workspace/note",data);
    }

}