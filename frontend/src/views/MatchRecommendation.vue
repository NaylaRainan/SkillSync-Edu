<template>
  <div class="container mt-4">

    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>🔥 Recommended Study Partners</h2>

      <button
        class="btn btn-outline-secondary"
        @click="router.push('/dashboard')"
      >
        ← Dashboard
      </button>
    </div>

    <hr>

    <div
      v-if="loading"
      class="text-center py-5"
    >
      <div class="spinner-border"></div>
    </div>

    <div v-else>

      <MatchCard
        v-for="item in recommendations"
        :key="item.user.id"
        :user="item.user"
        :score="item.score"
        :reasons="item.reasons"
        @profile="viewProfile"
        @connect="sendRequest"
      />

      <div
        v-if="recommendations.length === 0"
        class="alert alert-info"
      >
        No recommended partners found.
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

import MatchCard from "../components/MatchCard.vue";
import matchmakingApi from "../api/matchmaking";

const router = useRouter();

const loading = ref(true);
const recommendations = ref([]);

const loadRecommendation = async () => {

    loading.value = true;

    try {

        const res = await matchmakingApi.getRecommendations();

        console.log("Recommendation:", res.data);

        recommendations.value = res.data.data || [];

    } catch (err) {

        recommendations.value = [];

        alert(
            err.response?.data?.message ||
            "Terjadi kesalahan"
        );

    } finally {

        loading.value = false;

    }

};

const viewProfile = (user) => {
  router.push(`/profile/${user.id}`);
};

const sendRequest = async (user) => {
  try {
    await matchmakingApi.sendRequest(user.id);
    alert("Partner request sent!");
  } catch (err) {
    console.error(err);
    alert("Failed to send request");
  }
};

onMounted(loadRecommendation);
</script>