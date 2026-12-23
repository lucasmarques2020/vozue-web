<script setup>
// Enfeites da época (neve, fogos, confete…) num <canvas> fixo por cima do site, transparente e sem receber cliques.
// Some quando a pessoa desliga (rodapé ou selo do topo) e fica parado com "reduzir movimento".
import { onMounted, onBeforeUnmount, watch } from 'vue'
import { epoca, Epocas } from '../composables/epoca.js'

let enfeites = null
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
function atualizar() {
  const id = epoca.enfeites ? epoca.id : null
  if (!id && !enfeites) return
  if (!enfeites) enfeites = Epocas.criarEnfeites({ max: 60, densidade: 21000, opacidade: 0.9, zIndex: 45 })
  enfeites.definir(id, { claro: false, parado: semMovimento.matches })
}
onMounted(() => { atualizar(); semMovimento.addEventListener('change', atualizar) })
onBeforeUnmount(() => { semMovimento.removeEventListener('change', atualizar); enfeites?.destruir() })
watch(() => [epoca.id, epoca.enfeites], atualizar)
</script>

<template><span hidden></span></template>
