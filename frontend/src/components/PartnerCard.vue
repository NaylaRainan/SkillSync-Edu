<template>
  <div class="card shadow h-100">
    <div class="card-body">

      <h5>Active Partner</h5>

      <template v-if="partner">

        <h4>
          {{ partner.name || "-" }}
        </h4>

        <p>
          {{ partner.university || "-" }}
        </p>

      </template>

      <template v-else>

        <div class="text-center text-muted py-4">
          🤝 Belum memiliki partner.
        </div>

      </template>

    </div>
  </div>
</template>

<script setup>
defineProps({
  partner: {
    type: Object,
    default: null
  }
});
</script>