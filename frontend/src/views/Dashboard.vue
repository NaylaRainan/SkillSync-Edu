<template>
  <div class="container py-4">

    <WelcomeCard
      :user="dashboard.user"
      @logout="logout"
    />

    <!-- Quick Access -->
    <div class="card shadow-sm border-0 mt-4">

      <div class="card-header fw-bold">
        🚀 Quick Menu
      </div>

      <div class="card-body d-grid gap-2">

        <RouterLink class="btn btn-outline-primary" to="/profile">
          👤 Profile
        </RouterLink>

        <RouterLink class="btn btn-outline-warning" to="/learning-goal">
          🎯 Learning Goal
        </RouterLink>

        <RouterLink class="btn btn-outline-info" to="/availability">
          📅 Availability
        </RouterLink>

        <RouterLink class="btn btn-outline-success" to="/assessment">
          📝 Assessment
        </RouterLink>

        <RouterLink class="btn btn-dark" to="/matchmaking">
          🤝 Find Study Partner
        </RouterLink>

      </div>

    </div>

    <!-- Widgets -->
    <div class="row">

      <div class="col-md-6">
        <MeetingWidget
          :meeting="dashboard.meeting"
        />
      </div>

      <div class="col-md-6">
        <NotificationWidget
          :notifications="dashboard.notifications"
        />
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { RouterLink, useRouter } from "vue-router";

import dashboardApi from "../api/dashboard";
import { useAuthStore } from "../stores/auth";

import WelcomeCard from "../components/WelcomeCard.vue";
import AssessmentSummary from "../components/AssessmentSummary.vue";
import GoalCard from "../components/GoalCard.vue";
import PartnerCard from "../components/PartnerCard.vue";
import MeetingWidget from "../components/MeetingWidget.vue";
import NotificationWidget from "../components/NotificationWidget.vue";

const router = useRouter();
const auth = useAuthStore();

const dashboard = ref({});

async function loadDashboard() {
  try {
    const res = await dashboardApi.getDashboard();
    dashboard.value = res.data.data;
  } catch (err) {
    console.error(err);
  }
}

function logout() {
  auth.logout();
  router.push("/login");
}

onMounted(loadDashboard);
</script>