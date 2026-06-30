<template>

<div class="card shadow">

<div class="card-body">

<div class="row">

<div class="col-md-2">

<img

:src="partner.photo || '/default-user.png'"

class="rounded-circle"

style="width:90px;height:90px"

>

</div>

<div class="col-md-10">

<h4>

{{ partner.name }}

</h4>

<p>

{{ partner.university }}

</p>

<p>

Semester {{ partner.current_semester }}

</p>

<p>

{{ partner.bio }}

</p>

</div>

</div>

</div>

</div>

</template>

<script setup>

defineProps({

partner:Object

})

</script>