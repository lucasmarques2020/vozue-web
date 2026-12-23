<script setup>
// Foto recortada de uma persona fictícia (gerada por IA), em WebP responsivo: /personas/<nome>-<360|560|840>.webp
// Fora da primeira dobra, a imagem só é baixada quando chega perto da tela.
import { ref } from 'vue'
import { PERSONAS } from '../config/personas.js'
import { usarPerto } from '../composables/perto.js'
const props = defineProps({ nome: { type: String, required: true }, sizes: { type: String, default: '(max-width: 760px) 45vw, 280px' }, prioridade: Boolean })
const p = PERSONAS[props.nome]
const srcset = [360, 560, 840].map((w) => `/personas/${props.nome}-${w}.webp ${w}w`).join(', ')
const caixa = ref(null)
const perto = props.prioridade ? ref(true) : usarPerto(caixa)
</script>

<template>
  <!-- ordem importa: sizes/srcset antes de src, senão o navegador baixa a versão errada -->
  <img v-if="perto" class="foto-persona" :fetchpriority="prioridade ? 'high' : 'auto'" decoding="async" width="560" height="700"
    :sizes="sizes" :srcset="srcset" :src="`/personas/${nome}-360.webp`" :alt="p.alt" />
  <span v-else ref="caixa" class="foto-persona reserva" role="img" :aria-label="p.alt"></span>
</template>

<style scoped>
.foto-persona { display: block; width: 100%; height: auto; }
.reserva { aspect-ratio: 560 / 700; }
</style>
