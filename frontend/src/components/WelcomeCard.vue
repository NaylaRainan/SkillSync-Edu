<template>
  <div class="card shadow mb-4">
    <div class="card-body">

      <h3>
        Welcome,
        {{ user?.name || "-" }} 👋
      </h3>

      <p class="text-muted">
        {{ greeting }}
      </p>

    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

defineProps({
  user: {
    type: Object,
    default: () => ({})
  }
});

const greeting = computed(() => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
});
</script>