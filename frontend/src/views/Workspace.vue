<template>

<div class="container mt-4">

<h2>

Workspace

</h2>

<hr>

<div
v-if="loading"
class="text-center">

<div class="spinner-border"></div>

</div>

<div
v-else>

<PartnerInfoCard

:partner="workspace.partner"

/>

<div class="mt-3">

<ProgressCard

:progress="workspace.progress"

/>

</div>

<div class="mt-3">

<MeetingCard

:meeting="workspace.meeting"

/>

</div>

<div class="mt-3">

<NotesCard

@save="saveNote"

/>

</div>

</div>

</div>

</template>

<script setup>

import {ref,onMounted} from "vue"

import {useRoute} from "vue-router"

import workspaceApi from "../api/workspace"

import PartnerInfoCard from "../components/PartnerInfoCard.vue"

import ProgressCard from "../components/ProgressCard.vue"

import MeetingCard from "../components/MeetingCard.vue"

import NotesCard from "../components/NotesCard.vue"

const route=useRoute()

const workspaceId=route.params.id

const loading=ref(true)

const workspace=ref({})

async function loadWorkspace(){

const res=await workspaceApi.getWorkspace(workspaceId)

workspace.value=res.data.data

loading.value=false

}

async function saveNote(note){

await workspaceApi.createNote({

partnership_id:workspaceId,

note

})

alert("Discussion note saved.")

}

onMounted(loadWorkspace)

</script>