<template>
  <div
    class="card h-100 shadow-sm category-card"
    @click="$emit('select', category)"
    style="cursor:pointer"
  >
    <div class="card-body text-center">

      <i
        v-if="category.icon"
        :class="category.icon"
        style="font-size:40px"
      ></i>

      <h5 class="mt-3">
        {{ category.name }}
      </h5>

    </div>
  </div>
</template>

<script setup>

defineProps({

  category:Object

})

defineEmits(["select"])

</script>

<style scoped>

.category-card:hover{

transform:scale(1.03);

transition:.3s;

}

</style>