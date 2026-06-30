<template>

<div class="container mt-4">

<button
class="btn btn-outline-secondary mb-3"
@click="$router.push('/dashboard')">

← Back to Dashboard

</button>

<div class="card shadow">

<div class="card-header">

<h3>

📅 Availability

</h3>

</div>

<div class="card-body">

<div
v-for="day in days"
:key="day"
class="mb-3">

<label class="fw-bold">

{{ day }}

</label>

<select
class="form-select"
v-model="availability[day]">

<option value="">Not Available</option>

<option>Morning</option>

<option>Afternoon</option>

<option>Evening</option>

<option>Flexible</option>

</select>

</div>

<div class="mt-4">

<label>

Study Mode

</label>

<select
class="form-select"
v-model="availability.mode">

<option>Online</option>

<option>Offline</option>

<option>Hybrid</option>

</select>

</div>

<button
class="btn btn-primary mt-4"
@click="saveAvailability">

Save Availability

</button>

</div>

</div>

</div>

</template>

<script setup>

import { reactive } from "vue";
import Swal from "sweetalert2";
import availabilityApi from "../api/availability";

const days=[

"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday",
"Sunday"

];

const availability=reactive({

Monday:"",
Tuesday:"",
Wednesday:"",
Thursday:"",
Friday:"",
Saturday:"",
Sunday:"",
mode:"Online"

});

async function saveAvailability(){

    try{

        await availabilityApi.save(availability);

        Swal.fire({

            icon:"success",

            title:"Availability Saved"

        });

    }

    catch(err){

        Swal.fire({

            icon:"error",

            title:err.response?.data?.message || "Failed"

        });

    }

}

</script>