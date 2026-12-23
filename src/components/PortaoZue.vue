<script setup>
import Logo from './Logo.vue'
// Tela de entrada: o Zuê pede para a pessoa segurar o botão e provar que é humana (brincadeira, não é segurança).
import { ref, computed, onBeforeUnmount } from 'vue'
import Zue from './Zue.vue'
const emit = defineEmits(['entrar'])
const progresso = ref(0)
const estado = ref('espera') // espera | segurando | ok
let raf = 0, inicio = 0
const DURACAO = 1100
const humor = computed(() => (estado.value === 'ok' ? 'feliz' : estado.value === 'segurando' ? 'pensando' : 'neutro'))
const fala = computed(() => ({
  espera: 'Oi, eu sou o Zuê! Antes de entrar, prove que você é humano.',
  segurando: 'Hmm… escutando sua vibe… 🎧',
  ok: 'Humano confirmado! Bora fazer barulho 🎉',
}[estado.value]))
function segurar() {
  if (estado.value === 'ok') return
  estado.value = 'segurando'; inicio = performance.now()
  const passo = (t) => {
    progresso.value = Math.min(1, (t - inicio) / DURACAO)
    if (progresso.value >= 1) { estado.value = 'ok'; navigator.vibrate?.(30); setTimeout(() => emit('entrar'), 900); return }
    raf = requestAnimationFrame(passo)
  }
  raf = requestAnimationFrame(passo)
}
function soltar() {
  if (estado.value !== 'segurando') return
  cancelAnimationFrame(raf)
  estado.value = 'espera'
  const volta = () => { progresso.value = Math.max(0, progresso.value - 0.06); if (progresso.value > 0 && estado.value === 'espera') requestAnimationFrame(volta) }
  requestAnimationFrame(volta)
}
function teclado(e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); segurar() } }
function tecladoSolta(e) { if (e.key === ' ' || e.key === 'Enter') soltar() }
onBeforeUnmount(() => cancelAnimationFrame(raf))
const circ = 2 * Math.PI * 34
</script>

<template>
  <div class="portao" :class="{ saindo: estado === 'ok' }">
    <div class="estrelas" aria-hidden="true"><i v-for="n in 40" :key="n" :style="{ '--x': (n * 37) % 100 + '%', '--y': (n * 53) % 100 + '%', '--d': (n % 7) * 0.4 + 's' }"></i></div>
    <div class="miolo">
      <div class="balao" :key="estado">{{ fala }}</div>
      <div class="mascote-area"><Zue :humor="humor" /></div>
      <button class="segurar" :class="estado" @pointerdown.prevent="segurar" @pointerup="soltar" @pointerleave="soltar" @pointercancel="soltar"
        @keydown="teclado" @keyup="tecladoSolta" aria-label="Segure para provar que você é humano">
        <svg viewBox="0 0 80 80" class="anel" aria-hidden="true">
          <circle cx="40" cy="40" r="34" class="trilho" />
          <circle cx="40" cy="40" r="34" class="cheio" :style="{ strokeDasharray: circ, strokeDashoffset: circ * (1 - progresso) }" />
        </svg>
        <span class="mao">{{ estado === 'ok' ? '✅' : '🖐️' }}</span>
      </button>
      <p class="dica">{{ estado === 'ok' ? 'Carregando a diversão…' : 'Segure o botão para entrar' }}</p>
      <button v-if="estado !== 'ok'" class="pular-portao" @click="emit('entrar')">Pular e ir para o site</button>
      <div class="marca"><Logo /> Vozuê</div>
    </div>
  </div>
</template>

<style scoped>
.portao { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; overflow: hidden;
  background: radial-gradient(120% 90% at 50% 10%, rgba(var(--acento-rgb), .35), transparent 60%), radial-gradient(90% 70% at 80% 100%, rgba(var(--acento-2-rgb), .3), transparent 60%), #120f24;
  color: #fff; transition: opacity .7s ease .2s, transform .9s cubic-bezier(.7, 0, .3, 1) .1s; }
.portao.saindo { opacity: 0; transform: scale(1.15); pointer-events: none; }
.estrelas i { position: absolute; left: var(--x); top: var(--y); width: 3px; height: 3px; border-radius: 50%; background: #fff; opacity: .5; animation: brilho 3s ease-in-out infinite; animation-delay: var(--d); }
@keyframes brilho { 50% { opacity: .1; transform: scale(.6) } }
.miolo { position: relative; display: grid; justify-items: center; gap: 1.25rem; padding: 2rem; text-align: center; }
.balao { position: relative; max-width: 22rem; padding: .875rem 1.25rem; border-radius: 1.25rem; background: #fff; color: #1b1838; font-weight: 600; font-size: 1.05rem;
  box-shadow: 0 10px 40px rgba(0,0,0,.35); animation: entraBalao .45s cubic-bezier(.3, 1.6, .5, 1); }
.balao::after { content: ''; position: absolute; left: 50%; bottom: -10px; transform: translateX(-50%) rotate(45deg); width: 20px; height: 20px; background: #fff; border-radius: 3px; }
@keyframes entraBalao { from { transform: scale(.7); opacity: 0 } }
.mascote-area { width: min(220px, 52vw); animation: flutuar 4s ease-in-out infinite; filter: drop-shadow(0 30px 40px rgba(0,0,0,.45)); }
@keyframes flutuar { 50% { transform: translateY(-14px) } }
.segurar { position: relative; width: 96px; height: 96px; border: 0; border-radius: 50%; background: rgba(255,255,255,.08); cursor: pointer; display: grid; place-items: center;
  transition: transform .15s; touch-action: none; user-select: none; }
.segurar:hover { background: rgba(255,255,255,.14); }
.segurar.segurando { transform: scale(.94); }
.segurar:focus-visible { outline: 3px solid var(--acento-2); outline-offset: 4px; }
.anel { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
.trilho { fill: none; stroke: rgba(255,255,255,.18); stroke-width: 6; }
.cheio { fill: none; stroke: var(--acento); stroke-width: 6; stroke-linecap: round; }
.mao { font-size: 2.25rem; }
.dica { color: rgba(255,255,255,.75); font-size: .95rem; }
.pular-portao { background: none; border: 0; color: rgba(255,255,255,.75); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; padding: .4rem; }
.pular-portao:hover { color: #fff; }
.pular-portao:focus-visible { outline: 3px solid var(--acento-2); outline-offset: 3px; border-radius: 6px; }
.marca { display: flex; align-items: center; gap: .5rem; margin-top: 1rem; font: 800 1.25rem 'Bricolage Grotesque', sans-serif; opacity: .85; }
.marca .logo { width: 28px; height: 28px; }
@media (prefers-reduced-motion: reduce) { .mascote-area, .estrelas i { animation: none } }
</style>
