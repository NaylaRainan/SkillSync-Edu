<template>

<div class="card shadow">

<div class="card-body">

<h5>

Discussion Notes

</h5>

<textarea

v-model="note"

rows="6"

class="form-control"

></textarea>

<button

class="btn btn-primary mt-3"

@click="$emit('save',note)"

>

Save Note

</button>

</div>

</div>

</template>

<script setup>

import {ref} from "vue"

const note=ref("")

defineEmits(["save"])

</script>