<template>
  <div class="card shadow border-0 mb-4">
    <div class="card-body p-4">
      <!-- Judul Pertanyaan -->
      <h5 class="fw-bold text-dark mb-4">
        {{ question.question }}
      </h5>

      <!-- Daftar Pilihan Jawaban (A, B, C, D) -->
      <div
        v-for="option in options"
        :key="option.value"
        class="form-check p-3 rounded border mb-2 option-hover"
        :class="{ 'bg-light': selected === option.value }"
      >
        <input
          class="form-check-input ms-0 me-3"
          type="radio"
          :id="'q-' + question.id + '-' + option.value"
          :name="'question-' + question.id"
          :value="option.value"
          v-model="selected"
        />
        <label class="form-check-label w-100" :for="'q-' + question.id + '-' + option.value">
          <strong class="me-2">{{ option.value }}.</strong> {{ option.label }}
        </label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

// Mendefinisikan properti yang dikirim dari halaman induk (Assessment.vue)
const props = defineProps({
  question: {
    type: Object,
    required: true
  },
  modelValue: {
    type: String,
    default: ""
  }
});

// Mendefinisikan fungsi emit untuk mengirim balik jawaban yang dipilih ke induk
const emit = defineEmits(["update:modelValue"]);

// Logika sinkronisasi data dua arah (v-model) antara induk dan komponen ini
const selected = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v)
});

// PERBAIKAN BUG: Dibungkus menggunakan computed agar teks jawaban mengikuti perubahan data question secara realtime
const options = computed(() => [
  {
    value: "A",
    label: props.question.option_a
  },
  {
    value: "B",
    label: props.question.option_b
  },
  {
    value: "C",
    label: props.question.option_c
  },
  {
    value: "D",
    label: props.question.option_d
  }
]);
</script>

<style scoped>
.option-hover {
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.option-hover:hover {
  background-color: #f1f3f5;
}
</style>
