<template>

<div
class="card shadow-sm h-100"
style="cursor:pointer"
@click="$emit('select',skill)"
>

<div class="card-body">

<h5>

{{ skill.name }}

</h5>

<p>

{{ skill.description }}

</p>

<span class="badge bg-primary">

{{ skill.difficulty }}

</span>

</div>

</div>

</template>

<script setup>

defineProps({

skill:Object

})

defineEmits(["select"])

</script>