<template>
  <div class="container mt-4">

    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Assessment</h2>

      <button
        class="btn btn-outline-secondary"
        @click="router.push('/dashboard')"
      >
        ← Dashboard
      </button>
    </div>

    <hr>

    <h5 class="mb-3">Select Category</h5>

    <div class="row">

      <div
        class="col-md-4 mb-4"
        v-for="category in categories"
        :key="category.id"
      >
        <CategoryCard
          :category="category"
          @click="startQuiz(category)"
        />
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

import categoryApi from "../api/category";
import CategoryCard from "../components/CategoryCard.vue";

const router = useRouter();

const categories = ref([]);

const loadCategories = async () => {
  try {

    const res = await categoryApi.getAll();

    categories.value = res.data.data;

  } catch (err) {
    console.error("Load Category Error:", err);
  }
};

const startQuiz = (category) => {
  router.push(`/quiz/${category.id}`);
};

onMounted(() => {
  loadCategories();
});
</script>