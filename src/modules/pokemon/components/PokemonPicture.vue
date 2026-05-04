<template>
  <!-- Pokemon oculto - silueta con brillo pulsante -->
  <div
    v-if="!showPokemon"
    class="relative flex items-center justify-center my-4"
  >
    <div
      class="absolute w-40 h-40 rounded-full bg-[#534ab7]/20 animate-ping"
      style="animation-duration: 2s"
    ></div>
    <img
      v-if="!showPokemon"
      :src="pokemonImage"
      class="rightness-0 h-[200px] relative z-10 drop-shadow-[0_0_18px_rgba(83,74,183,0.6)] animate-pulse"
      style="animation-duration: 3s"
    />
  </div>
  <!-- Pokemon revelado - aparacion con brillo verde -->
  <div v-else class="relative flex items-center justify-center my-4">
    <div
      class="absolute w-44 h-44 rounded-full bg-[#1d9e75]/15 animate-ping"
      style="animation-duration: 1.5s; animation-iteration-count: 3"
    ></div>
    <img
      :src="pokemonImage"
      alt="pokemon imagen"
      class="fade-in h-[200px] relative z-10 drop-shadow-[0_0_24px_rgba(29,158,117,0.7)]"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  pokemonId: number;
  showPokemon?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showPokemon: false,
});

const pokemonImage = computed(() => {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${props.pokemonId}.svg`;
});
</script>

<style scoped>
img {
  user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  -webkit-user-select: none;
  -webkit-user-drag: none;
}
</style>
