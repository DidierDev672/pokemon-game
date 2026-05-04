<template>
  <button
    @click="$emit('resetGame')"
    class="poke-btn font-['Press_Start_2P'] text-[11px] text-[#1a1a2e] bg-[#f8f8d0] px-6 py-3.5 cursor-pointer relative tracking-wide active:translate-y-[5px] hover:translate-y-[2px] transition-all duration-75"
  >
    Jugar de nuevo?
  </button>
</template>

<script setup lang="ts">
defineEmits<{
  resetGame: [];
}>();
</script>

<style scoped>
.poke-btn {
  box-shadow:
    inset -3px -3px 0 #a0a060,
    inset 3px 3px 0 #fffff0,
    0 6px 0 #2c2c54,
    4px 10px 0 rgba(0, 0, 0, 0.4);
}

.poke-btn::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.5);
  pointer-events: none;
}

/* Boton A de confirmacion decorativo */
.poke-btn::after {
  content: "A";
  position: absolute;
  top: -18px;
  right: -18px;
  width: 22px;
  height: 22px;
  background: #e84040;
  border-radius: 50%;
  font-size: 9px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 3px 0 #8b1a1a,
    2px 5px 0 rgba(0, 0, 0, 0.3);
  line-height: 22px;
  text-align: center;
}

.poke-btn:hover {
  box-shadow:
    inset -3px -3px 0 #a0a060,
    inset 3px 3px 0 #fffff0,
    0 4px 0 #2c2c54,
    3px 7px 0 rgba(0, 0, 0, 0.4);
}

.poke-btn:active {
  box-shadow:
    inset -3px -3px 0 #a0a060,
    inset 3px 3px 0 #fffff0,
    0 1px 0 #2c2c54,
    1px 3px 0 rgba(0, 0, 0, 0.3);
}
</style>
