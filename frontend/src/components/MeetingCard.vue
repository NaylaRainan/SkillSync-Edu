<template>
  <div class="card shadow h-100">
    <div class="card-body">

      <h5>Next Meeting</h5>

      <template v-if="meeting">

        <p>📅 {{ meeting.meeting_date }}</p>

        <p>🕒 {{ meeting.meeting_time }}</p>

      </template>

      <template v-else>

        <div class="text-center text-muted py-4">
          📅 Belum ada meeting.
        </div>

      </template>

    </div>
  </div>
</template>

<script setup>
defineProps({
  meeting: {
    type: Object,
    default: null
  }
});
</script>