<template>
  <div class="card shadow">
    <div class="card-body">

      <h5>Notifications</h5>

      <ul
        v-if="notifications.length"
        class="list-group"
      >
        <li
          class="list-group-item"
          v-for="item in notifications"
          :key="item.id"
        >
          {{ item.message }}
        </li>
      </ul>

      <div
        v-else
        class="text-center text-muted py-4"
      >
        🔔 Belum ada notifikasi.
      </div>

    </div>
  </div>
</template>

<script setup>
defineProps({
  notifications: {
    type: Array,
    default: () => []
  }
});
</script>