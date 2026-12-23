<script setup>
// Selo da época no topo do hero: saudação, até quando vai e o botão para desligar os enfeites.
import { computed } from 'vue'
import { epoca, dadosEpoca, fimEpoca, alternarEnfeites } from '../composables/epoca.js'
const E = computed(() => dadosEpoca())
</script>

<template>
  <p v-if="E" class="selo-epoca">
    <span class="emoji" aria-hidden="true">{{ E.emoji }}</span>
    <b>{{ E.saudacao }}</b>
    <span class="ate">Tema de {{ E.nome }}<template v-if="fimEpoca()"> até {{ fimEpoca() }}</template></span>
    <button type="button" class="enfeites" :aria-pressed="epoca.enfeites" @click="alternarEnfeites">{{ epoca.enfeites ? 'Esconder enfeites' : 'Mostrar enfeites' }}</button>
  </p>
</template>

<style scoped>
.selo-epoca { display: inline-flex; align-items: center; flex-wrap: wrap; gap: .35rem .6rem; padding: .4rem .5rem .4rem .8rem; border-radius: 999px; font-size: .9rem;
  background: rgba(var(--acento-rgb), .14); border: 1px solid rgba(var(--acento-rgb), .4); }
.emoji { font-size: 1.15rem; line-height: 1; }
.ate { color: var(--fraco); }
.enfeites { border: 0; cursor: pointer; padding: .25rem .7rem; border-radius: 999px; font-size: .8rem; font-weight: 600; background: rgba(255, 255, 255, .1); color: var(--texto); }
.enfeites:hover { background: rgba(255, 255, 255, .18); }
@media (max-width: 480px) { .selo-epoca { border-radius: 18px; font-size: .85rem; } }
</style>
