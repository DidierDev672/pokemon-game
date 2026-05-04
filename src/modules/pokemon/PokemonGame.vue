<template>
  <!-- Pantalla de carga  -->
  <section
    v-if="isLoadiong || randomPokemon.id === null"
    class="relative flex flex-col justify-center items-center w-screen h-screen bg-[#1a1a2e] overflow-hiddenen"
  >
    <!-- Cuadricula de mapa -->
    <div
      class="absolute inset-0 pointer-events-none"
      style="
        background-image:
          linear-gradient(rgba(83, 74, 183, 0.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(83, 74, 183, 0.15) 1px, transparent 1px);
        background-size: 32px 32px;
      "
    ></div>

    <!-- Contenido de carga -->
    <div
      class="relative z-10 border-[3px] border-[#534ab7] bg-[#1a1a2e]/90 px-10 py-8 text-center"
      style="
        box-shadow:
          0 0 0 2px #1a1a2e,
          0 0 0 5px #534ab7;
      "
    >
      <h1
        class="font-['Press_Start_2P'] text-[#f8f8d0] text-sm mb-4 tracking-wide"
      >
        Esperando por favor
      </h1>
      <h3
        class="font-['Press_Start_2P'] text-[#9fe1cb] text-[9px] animate-pulse tracking-widest"
      >
        ▶ Cargando pokémons...
      </h3>
    </div>
  </section>

  <!-- Pantalla de juego -->
  <section
    v-else
    class="relative flex flex-col justify-center items-center w-screen h-screen bg-[#1a1a2e] overflow-hidden"
  >
    <!-- Cuadricula de mapa -->
    <div
      class="absolute inset-0 pointer-events-none"
      style="
        ackground-image:
          linear-gradient(rgba(83, 74, 183, 0.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(83, 74, 183, 0.15) 1px, transparent 1px);
        background-size: 32px 32px;
      "
    ></div>

    <!-- Pokeballs decorativas -->
    <div
      class="absolute -top-16 -right-16 w-64 h-64 rounded-full border-[36px] border-transparent opacity-[0.07] animate-spin"
      style="
        border-top-color: #e84040;
        border-bottom-color: #f8f8d0;
        animation-duration: 26s;
      "
    ></div>
    <div
      class="absolute -bottom-10 -left-10 w-40 h-40 rounded-full border-[22px] border-transparent opacity-[0.07] animate-spin"
      style="
        border-left-color: #534ab7;
        border-right-color: #378add;
        animation-duration: 18s;
        animation-direction: reverse;
      "
    ></div>
    <div
      class="absolute top-8 left-20 w-20 h-20 rounded-full border-[12px] border-transparent opacity-[0.07] animate-spin"
      style="
        border-top-color: #ef9f27;
        border-bottom-color: #e84040;
        animation-duration: 13s;
      "
    ></div>

    <!-- ítulo estilo diálogo Pokémon -->
    <div
      class="relative z-10 border-[3px] border-[#534ab7] bg-[#1a1a2e]/90 px-8 py-4 mb-6 text-center"
      style="
        box-shadow:
          0 0 0 2px #1a1a2e,
          0 0 0 5px #534ab7;
      "
    >
      <h1 class="font-['Press_Start_2P'] text-[#f8f8d0] text-sm tracking-wide">
        ¿Quién es este pokémon?
      </h1>
    </div>
    <ResetPlay
      v-if="gameStatus !== GameStatus.Playing"
      @resetGame="restertGame()"
    />
    <!-- Pokemon Picture -->
    <PokemonPicture
      :pokemon-id="randomPokemon.id"
      :show-pokemon="gameStatus !== GameStatus.Playing"
    />

    <!-- Pokemon Options -->
    <PokemonOption
      :options="options"
      :block-selection="disableSelection"
      @selected-option="checkAnswer"
      :correct-answer="randomPokemon.id"
    />
  </section>
</template>
<script setup lang="ts">
import PokemonPicture from "./components/PokemonPicture.vue";
import PokemonOption from "./components/PokemonOption.vue";
import ResetPlay from "./components/ResetPlay.vue";
import { usePokemonGame } from "./composables/UsePokemonGame";
import { GameStatus } from "./interfaces";

const {
  gameStatus,
  randomPokemon,
  isLoadiong,
  pokemonOption: options,
  checkAnswer,
  disableSelection,
  restertGame,
} = usePokemonGame();
</script>

<style scoped>
@keyframes twinkle {
  0%,
  100% {
    opacity: 0.15;
    transform: scale(1);
  }
  50% {
    opacity: 0.55;
    transform: scale(1.5);
  }
}

.poke-star {
  position: absolute;
  width: 4px;
  height: 4px;
  background: white;
  border-radius: 50%;
  pointer-events: none;
  animation: twinkle ease-in-out infinite;
}
</style>
