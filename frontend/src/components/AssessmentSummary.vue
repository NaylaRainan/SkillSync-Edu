<template>

<div class="card shadow">

<div class="card-body">

<h5>

Notifications

</h5>

<ul class="list-group">

<li

class="list-group-item"

v-for="item in notifications"

:key="item.id"

>

{{ item.message }}

</li>

</ul>

</div>

</div>

</template>

<script setup>

defineProps({

notifications:Array

})

</script>