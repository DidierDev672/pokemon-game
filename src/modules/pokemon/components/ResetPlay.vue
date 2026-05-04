<template>
  <button
    @click="$emit('resetGame')"
    class="bg-blue-500 text-white p-2 rounded"
  >
    Jugar de nuevo?
  </button>
</template>

<script setup lang="ts">
defineEmits<{
  resetGame: [];
}>();
</script>
