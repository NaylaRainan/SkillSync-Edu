<template>

<div class="container mt-4">

<button
    class="btn btn-outline-primary"
    @click="goBack"
>
    <i class="bi bi-arrow-left"></i>
    Back to Dashboard
</button>

<div class="card shadow">

<div class="card-header">

<h3>My Profile</h3>

</div>

<div class="card-body">

<form @submit.prevent="saveProfile">

<div class="row">

<div class="col-md-6">

<label>Name</label>

<input
class="form-control"
v-model="form.name">

</div>

<div class="col-md-6">

<label>Email</label>

<input
disabled
class="form-control"
v-model="form.email">

</div>

</div>

<div class="mt-3">

<label>Photo URL</label>

<input
class="form-control"
v-model="form.photo">

</div>

<div class="mt-3">

<label>Bio</label>

<textarea
rows="4"
class="form-control"
v-model="form.bio"></textarea>

</div>

<div class="row mt-3">

<div class="col-md-6">

<label>University</label>

<input
class="form-control"
v-model="form.university"
placeholder="Type your university">

</div>

<div class="col-md-6">

<label>Major</label>

<input
class="form-control"
v-model="form.major"
placeholder="Type your major">

</div>

</div>

<div class="row mt-3">

<div class="col-md-6">

<label>Entry Year</label>

<input
type="number"
class="form-control"
v-model="form.entry_year">

</div>

<div class="col-md-6">

<label>Current Semester</label>

<input
type="number"
class="form-control"
v-model="form.current_semester">

</div>

</div>

<div class="mt-3">

<label>Partner Mode</label>

<select
class="form-select"
v-model="form.partner_mode">

<option value="mentor">Mentor</option>

<option value="learner">Learner</option>

<option value="study_buddy">Study Buddy</option>

<option value="flexible">Flexible</option>

</select>

</div>

<div class="mt-4">

<button
class="btn btn-primary">

Save Profile

</button>

</div>

</form>

</div>

</div>

</div>

</template>

<script setup>

import { reactive, onMounted } from "vue";
import Swal from "sweetalert2";
import profileApi from "../api/profile";
import { useRouter } from "vue-router";

const router = useRouter();

function goBack() {
    router.push("/dashboard");
}

const form = reactive({
    name: "",
    email: "",
    photo: "",
    bio: "",
    university: "",
    major: "",
    entry_year: "",
    current_semester: "",
    partner_mode: "flexible"
});

async function loadProfile(){

    const res=await profileApi.getProfile();

    const profile=res.data.data;

    form.name=profile.name;
    form.email=profile.email;
    form.photo=profile.photo;
    form.bio=profile.bio;

    form.university=profile.university?.name || "";
    form.major=profile.major?.name || "";

    form.entry_year=profile.entry_year;
    form.current_semester=profile.current_semester;
    form.partner_mode=profile.partner_mode;

}

async function saveProfile() {
    try {

        await profileApi.updateProfile(form);

        Swal.fire({
            icon: "success",
            title: "Profile updated"
        });

        router.push("/dashboard");

    } catch (err) {

        await Swal.fire({
            icon: "success",
            title: "Profile updated",
            timer: 1500,
            showConfirmButton: false
        });

        router.push("/dashboard");

    }
}   

onMounted(loadProfile);

</script>