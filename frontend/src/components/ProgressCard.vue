<template>

<div class="card shadow">

<div class="card-body">

<h5>

Learning Progress

</h5>

<div class="progress">

<div

class="progress-bar"

:style="{

width:progress+'%'

}"

>

{{ progress }}%

</div>

</div>

</div>

</div>

</template>

<script setup>

defineProps({

progress:Number

})

</script>