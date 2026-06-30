<template>
  <div class="d-flex">

    <Sidebar />

    <div class="flex-grow-1">

      <Topbar />

      <div class="container-fluid p-4">
        <router-view />
      </div>

    </div>

  </div>
</template>

<script setup>
import Sidebar from "../components/Sidebar.vue"
import Topbar from "../components/Topbar.vue"
</script>