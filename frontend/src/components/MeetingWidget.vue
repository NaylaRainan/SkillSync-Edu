<template>

<div class="card shadow h-100">

<div class="card-body">

<h5>

Next Meeting

</h5>

<div v-if="meeting">

<p>

📅 {{ meeting.date }}

</p>

<p>

🕒 {{ meeting.time }}

</p>

</div>

<div v-else>

No Meeting Scheduled

</div>

</div>

</div>

</template>

<script setup>

defineProps({

meeting:Object

})

</script>