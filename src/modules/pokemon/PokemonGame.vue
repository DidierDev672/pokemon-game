<template>
  <section
    v-if="isLoadiong || randomPokemon.id === null"
    class="flex flex-col justify-center items-center w-screen h-screen"
  >
    <h1 class="text-3xl">Esperando por favor</h1>
    <h3 class="animate-pulse">Cargando pokemons</h3>
  </section>

  <section
    v-else
    class="flex flex-col justifiy-center items-center w-screen h-screen"
  >
    <h1 class="m-5">Quien es este pokemon?</h1>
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
