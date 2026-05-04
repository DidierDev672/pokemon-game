<template>
  <section class="mt-5 flex flex-col">
    <button
      v-for="{ name, id } in options"
      :key="id"
      @click="$emit('selectedOption', id)"
      :disabled="blockSelection"
      :class="[
        'capitalize bg-blue-500 text-white shadow-md rounded-lg p-3 m-2 cursor-pointer w-40 text-center transition-all hover:bg-gray-100 :disabled:cursor-not-allowed',
        {
          'bg-green-500/40 text-white hover:bg-green-600':
            id === correctAnswer && blockSelection,
          'bg-red-500/40 text-white hover:bg-red-600':
            id !== correctAnswer && blockSelection,
        },
      ]"
    >
      {{ name }}
    </button>
  </section>
</template>

<script setup lang="ts">
import { type Pokemon } from "../interfaces";

interface Props {
  options: Pokemon[];
  blockSelection: boolean;
  correctAnswer: number;
}

defineProps<Props>();

defineEmits<{
  selectedOption: [id: number];
}>();
</script>

<style scoped></style>
