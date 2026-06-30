<template>

<div class="card shadow mb-3">

<div class="card-body">

<div class="row">

<div class="col-md-2 text-center">

<img

:src="request.sender.photo || '/default-user.png'"

class="rounded-circle"

width="80"

height="80"

>

</div>

<div class="col-md-7">

<h5>

{{ request.sender.name }}

</h5>

<p>

{{ request.sender.university }}

</p>

<p>

Semester {{ request.sender.current_semester }}

</p>

<span class="badge bg-success">

Compatibility {{ request.compatibility_score }}%

</span>

</div>

<div class="col-md-3">

<button

class="btn btn-success w-100 mb-2"

@click="$emit('accept',request)"

>

Accept

</button>

<button

class="btn btn-danger w-100"

@click="$emit('reject',request)"

>

Reject

</button>

</div>

</div>

</div>

</div>

</template>

<script setup>

defineProps({

request:Object

})

defineEmits([

"accept",

"reject"

])

</script>