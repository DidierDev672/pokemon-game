import { computed, onMounted, ref } from "vue";
import {
  GameStatus,
  type Pokemon,
  type PokemonListResponse,
} from "../interfaces";
import { pokemonApi } from "../api/pokemonApi";

import confetti from "canvas-confetti";

export const usePokemonGame = () => {
  const gameStatus = ref<GameStatus>(GameStatus.Playing);

  const pokemons = ref<Pokemon[]>([]);
  const pokemonOption = ref<Pokemon[]>([]);

  const randomPokemon = computed(() => {
    const randomIndex = Math.floor(Math.random() * pokemonOption.value.length);
    return pokemonOption.value[randomIndex];
  });
  const isLoadiong = computed(() => pokemons.value.length === 0);

  const getPokemons = async (): Promise<Pokemon[]> => {
    const response = await pokemonApi.get<PokemonListResponse>("/?limit=151");

    const pokemonsArray = response.data.results.map((pokemon) => {
      const urlParts = pokemon.url.split("/");
      const id = urlParts.at(-2) ?? 0;

      return {
        id: +id,
        name: pokemon.name,
      };
    });

    return pokemonsArray.sort(() => Math.random() - 0.5);
  };

  const getNextRounds = (howMany: number = 4) => {
    gameStatus.value = GameStatus.Playing;
    pokemonOption.value = pokemons.value.splice(0, howMany);
    pokemons.value = pokemons.value.slice(howMany);
  };

  const checkAnswer = (id: number) => {
    const hasWon = randomPokemon.value.id === id;

    switch (hasWon) {
      case true:
        gameStatus.value = GameStatus.Won;
        confetti({
          particleCount: 300,
          spread: 150,
          origin: { y: 0.6 },
        });
        break;
      case false:
        gameStatus.value = GameStatus.Lost;
        break;
    }
  };

  const restertGame = () => {
    getNextRounds();
  };

  const disableSelection = computed(
    () => gameStatus.value !== GameStatus.Playing,
  );

  onMounted(async () => {
    await new Promise((r) => setTimeout(r, 2000));
    pokemons.value = await getPokemons();
    getNextRounds();
  });

  return {
    gameStatus,
    isLoadiong,
    randomPokemon,
    pokemonOption,
    disableSelection,

    //TODO: Methods
    getNextOptions: getNextRounds,
    checkAnswer,
    restertGame,
  };
};
