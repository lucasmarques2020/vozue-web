<script setup>
// Onda "ao vivo": desenha o áudio que está tocando (analisador do Web Audio); parada, fica respirando.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { pegarAnalisador, tocando, player } from '../composables/audio.js'
const tela = ref(null)
let raf = 0, dados = null, t = 0, visivel = false, obs = null
const parado = window.matchMedia('(prefers-reduced-motion: reduce)')
function desenhar() {
  const c = tela.value; if (!c) return
  const dpr = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight
  if (c.width !== w * dpr) { c.width = w * dpr; c.height = h * dpr }
  const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h)
  const barras = Math.max(24, Math.floor(w / 9)), estilo = getComputedStyle(document.documentElement)
  const grad = g.createLinearGradient(0, 0, w, 0)
  grad.addColorStop(0, estilo.getPropertyValue('--acento-2').trim() || '#14b8a6'); grad.addColorStop(1, estilo.getPropertyValue('--acento').trim() || '#ff5a3c')
  g.fillStyle = grad
  let niveis = null
  if (tocando.value || player.estado === 'tocando') {
    const a = pegarAnalisador(); dados ||= new Uint8Array(a.frequencyBinCount); a.getByteTimeDomainData(dados)
    niveis = []
    const passo = Math.floor(dados.length / barras)
    for (let i = 0; i < barras; i++) { let m = 0; for (let j = 0; j < passo; j++) m = Math.max(m, Math.abs(dados[i * passo + j] - 128)); niveis.push(Math.min(1, m / 80)) }
  }
  if (!parado.matches) t += 0.04
  for (let i = 0; i < barras; i++) {
    const base = 0.08 + 0.05 * Math.sin(t + i * 0.4)
    const v = niveis ? Math.max(base, niveis[i]) : base
    const bh = Math.max(4, v * h * 0.9), x = i * (w / barras) + 2
    g.beginPath(); g.roundRect(x, (h - bh) / 2, Math.max(3, w / barras - 5), bh, 3); g.fill()
  }
  raf = visivel ? requestAnimationFrame(desenhar) : 0
}
// só anima enquanto está na tela (economiza CPU e bateria)
onMounted(() => {
  obs = new IntersectionObserver(([it]) => { visivel = it.isIntersecting; if (visivel && !raf) raf = requestAnimationFrame(desenhar) })
  obs.observe(tela.value)
})
onBeforeUnmount(() => { cancelAnimationFrame(raf); obs?.disconnect() })
</script>

<template><canvas ref="tela" class="onda" aria-hidden="true"></canvas></template>

<style scoped>
.onda { width: 100%; height: 100%; display: block; }
</style>
