<script setup lang="ts">
import PokemonGame from "./modules/pokemon/PokemonGame.vue";
</script>

<template>
  <!-- Contenedor principal del backgroud -->
  <div
    class="relative min-h-screen bg-[#1a1a2e] overflow-hidden flex items-center justify-center"
  >
    <!-- Cuadricula estilo mapa pokemon -->
    <div
      class="absolute inset-0"
      style="
        background-image:
          linear-gradient(rgba(83, 74, 183, 0.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(83, 74, 183, 0.15) 1px, transparent 1px);
        background-size: 32px 32px;
      "
    ></div>

    <!-- Pokeballs decorativas girando -->
    <div
      class="absolute -top-16 -right-16 w-72 h-72 rounded-full border-[40px] border-transparent animate-spin opacity-[0.07]"
      style="
        border-top-color: #e84040;
        border-bottom-color: #f8f8d0;
        animation-duration: 28s;
      "
    ></div>

    <div
      class="absolute -bottom-10 -left-10 w-44 h-44 rounded-full border-[26px] border-transparent animate-spin opacity-[0.07]"
      style="
        border-left-color: #534ab7;
        border-right-color: #378add;
        animation-duration: 20s;
        animation-direction: reverse;
      "
    ></div>

    <div
      class="absolute top-8 left-16 w-24 h-24 rounded-full border-[14px] border-transparent animate-spin opacity-[0.07]"
      style="
        border-top-color: #ef9f27;
        border-bottom-color: #e84040;
        animation-duration: 14s;
      "
    ></div>

    <!-- Iconos pixel flotantes -->
    <span
      class="poke-icon text-[#9fe1cb] text-2xl"
      style="top: 12%; left: 8%; animation-duration: 6s"
      >★</span
    >
    <span
      class="poke-icon text-[#9fe1cb] text-xl"
      style="top: 65%; left: 80%; animation-duration: 8s; animation-delay: -2s"
      >✦</span
    >
    <span
      class="poke-icon text-[#ef9f27] text-xl"
      style="top: 80%; left: 18%; animation-duration: 7s; animation-delay: -4s"
      >◆</span
    >
    <span
      class="poke-icon text-[#e84040] text-2xl"
      style="top: 20%; left: 75%; animation-duration: 9s; animation-delay: -1s"
      >★</span
    >
    <span
      class="poke-icon text-[#f8f8d0] text-sm"
      style="top: 45%; left: 4%; animation-duration: 5s; animation-delay: -3s"
      >◈</span
    >
    <span
      class="poke-icon text-[#9fe1cb] text-sm"
      style="top: 10%; left: 50%; animation-duration: 11s; animation-delay: -5s"
      >✦</span
    >

    <!-- Estrellas parpadeantes -->
    <span
      class="poke-star"
      style="top: 15%; left: 30%; animation-duration: 2.5s"
    ></span>
    <span
      class="poke-star"
      style="
        top: 40%;
        left: 88%;
        animation-duration: 3.2s;
        animation-delay: -1s;
      "
    ></span>
    <span
      class="poke-star"
      style="
        top: 72%;
        left: 55%;
        animation-duration: 2s;
        animation-delay: -0.5s;
      "
    ></span>
    <span
      class="poke-star"
      style="
        top: 58%;
        left: 22%;
        animation-duration: 3.8s;
        animation-delay: -2s;
      "
    ></span>
    <span
      class="poke-star"
      style="
        top: 88%;
        left: 70%;
        animation-duration: 2.8s;
        animation-delay: -1.5s;
      "
    ></span>
    <PokemonGame />
  </div>
</template>

<style scope>
@keyframes float-up {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0.12;
  }
  50% {
    transform: translateY(-18px) scale(1.08);
    opacity: 0.18;
  }
  100% {
    transform: translateY(0) scale(1);
    opacity: 0.12;
  }
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.15;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.4);
  }
}

.poke-icon {
  position: absolute;
  font-family: "Press Start 2P", monospace;
  pointer-events: none;
  animation: float-up ease-in-out infinite;
}

.poke-star {
  position: absolute;
  width: 4px;
  height: 4px;
  background: white;
  border-radius: 50%;
  animation: twinkle ease-in-out infinite;
}
</style>
