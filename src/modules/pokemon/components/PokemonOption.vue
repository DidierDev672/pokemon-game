<template>
  <section class="mt-5 flex flex-col items-center gap-1 z-10 relative">
    <button
      v-for="{ name, id } in options"
      :key="id"
      @click="$emit('selectedOption', id)"
      :disabled="blockSelection"
      :class="[
        // ✅ Base — estilo cuadro de diálogo Pokémon
        'font-[\'Press_Start_2P\'] text-[9px] tracking-wide capitalize',
        'border-[3px] px-6 py-3 w-52 text-center',
        'transition-all duration-100 cursor-pointer',
        'hover:-translate-y-0.5 active:translate-y-1',

        // ✅ Estado normal — sin respuesta aún
        {
          'bg-[#1a1a2e] text-[#f8f8d0] border-[#534ab7] hover:bg-[#534ab7]':
            !blockSelection,
        },

        // ✅ Respuesta correcta
        {
          'bg-[#0f6e56] text-[#9fe1cb] border-[#1d9e75] hover:bg-[#0f6e56] cursor-default':
            id === correctAnswer && blockSelection,
        },

        // ✅ Respuesta incorrecta
        {
          'bg-[#791f1f] text-[#f09595] border-[#e24b4a] hover:bg-[#791f1f] cursor-default':
            id !== correctAnswer && blockSelection,
        },
      ]"
      :style="{
        boxShadow:
          id === correctAnswer && blockSelection
            ? '0 0 0 2px #1a1a2e, 0 0 0 5px #1d9e75'
            : id !== correctAnswer && blockSelection
              ? '0 0 0 2px #1a1a2e, 0 0 0 5px #e24b4a'
              : '0 0 0 2px #1a1a2e, 0 0 0 5px #534ab7',
      }"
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
