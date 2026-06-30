<template>

<div>

<div class="progress">

<div
class="progress-bar bg-success"
:style="{

width:score+'%'

}"
>

{{ score }}%

</div>

</div>

</div>

</template>

<script setup>

defineProps({

score:Number

})

</script>