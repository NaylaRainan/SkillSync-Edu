<template>
  <div class="card mb-3 shadow-sm">

    <div class="card-body">

      <div class="d-flex justify-content-between">

        <div>

          <h5>{{ user.name }}</h5>

          <p class="text-muted mb-1">
            {{ user.email }}
          </p>

          <span class="badge bg-success">
            Compatibility {{ score }}%
          </span>

        </div>

        <div>

          <button
            class="btn btn-primary me-2"
            @click="$emit('profile', user)"
          >
            Profile
          </button>

          <button
            class="btn btn-success"
            @click="$emit('connect', user)"
          >
            Connect
          </button>

        </div>

      </div>

      <hr>

      <ul>
        <li
          v-for="reason in reasons"
          :key="reason"
        >
          {{ reason }}
        </li>
      </ul>

    </div>

  </div>
</template>

<script setup>
defineProps({
  user: Object,
  score: Number,
  reasons: Array
})

defineEmits([
  "profile",
  "connect"
])
</script>