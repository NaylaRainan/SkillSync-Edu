<template>
  <div class="card shadow h-100">
    <div class="card-body">

      <h5>Learning Goals</h5>

      <ul
        v-if="goals.length"
        class="list-group"
      >
        <li
          class="list-group-item"
          v-for="goal in goals"
          :key="goal.id"
        >
          {{ goal.skill?.name || "-" }}
        </li>
      </ul>

      <div
        v-else
        class="text-center text-muted py-4"
      >
        🎯 Belum memiliki learning goal.
      </div>

    </div>
  </div>
</template>

<script setup>
defineProps({
  goals: {
    type: Array,
    default: () => []
  }
});
</script>