<script setup>
// Zuê, o mascote: as barras de onda da logo ganham rosto. A barra do meio é o personagem; as outras "dançam".
// Segue as cores do tema (Personalização). Os olhos acompanham o mouse.
// humor: neutro | feliz | pensando (no portão: esperando, liberado, segurando o botão)
import { ref, onMounted, onBeforeUnmount } from 'vue'
const props = defineProps({ humor: { type: String, default: 'neutro' } })
const raiz = ref(null)
const olho = ref({ x: 0, y: 0 })
const id = Math.random().toString(36).slice(2, 8)
function mover(e) {
  const r = raiz.value?.getBoundingClientRect(); if (!r) return
  const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.35)
  const d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 320)
  olho.value = { x: (dx / d) * 2.6 * m, y: (dy / d) * 3 * m }
}
onMounted(() => window.addEventListener('pointermove', mover, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('pointermove', mover))
</script>

<template>
  <svg ref="raiz" class="zue" :class="'humor-' + props.humor" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient :id="'zc' + id" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--acento)" /><stop offset="1" stop-color="var(--acento-2)" />
      </linearGradient>
    </defs>
    <!-- barras que dançam (cores do tema) -->
    <rect class="barra b1" x="22" y="92" width="26" height="56" rx="13" fill="var(--acento)" opacity=".75" />
    <rect class="barra b2" x="54" y="64" width="26" height="112" rx="13" fill="var(--acento)" />
    <rect class="barra b4" x="120" y="64" width="26" height="112" rx="13" fill="var(--acento-2)" />
    <rect class="barra b5" x="152" y="92" width="26" height="56" rx="13" fill="var(--acento-2)" opacity=".75" />
    <!-- o Zuê -->
    <g class="corpo">
      <rect x="78" y="26" width="44" height="164" rx="22" :fill="`url(#zc${id})`" />
      <g class="olhos">
        <ellipse cx="91" cy="70" rx="7" ry="9" fill="#fff" /><ellipse cx="109" cy="70" rx="7" ry="9" fill="#fff" />
        <g :transform="`translate(${olho.x} ${olho.y})`">
          <circle cx="92" cy="71" r="4" fill="#1b1838" /><circle cx="110" cy="71" r="4" fill="#1b1838" />
          <circle cx="93.4" cy="69.4" r="1.3" fill="#fff" /><circle cx="111.4" cy="69.4" r="1.3" fill="#fff" />
        </g>
      </g>
      <circle cx="84" cy="85" r="4" fill="#fff" opacity=".35" /><circle cx="116" cy="85" r="4" fill="#fff" opacity=".35" />
      <!-- boca: muda com o humor -->
      <path v-if="props.humor === 'feliz'" d="M86 89 q14 20 28 0 z" fill="#1b1838" />
      <path v-if="props.humor === 'feliz'" d="M92 96 q8 6 16 0 q-2 5-8 5 t-8-5z" fill="#ff8f7a" />
      <ellipse v-else-if="props.humor === 'pensando'" cx="100" cy="93" rx="4.5" ry="5.5" fill="#1b1838" />
      <path v-else d="M90 90 q10 9 20 0" fill="none" stroke="#1b1838" stroke-width="3.2" stroke-linecap="round" />
    </g>
  </svg>
</template>

<style scoped>
.zue { display: block; width: 100%; height: auto; overflow: visible; }
.barra { transform-box: fill-box; transform-origin: center; animation: danca 1.6s ease-in-out infinite; }
.b1 { animation-delay: -.2s } .b2 { animation-delay: -.6s } .b4 { animation-delay: -1s } .b5 { animation-delay: -1.3s }
@keyframes danca { 0%, 100% { transform: scaleY(1) } 50% { transform: scaleY(.72) } }
.humor-pensando .barra { animation-duration: .5s; }
.humor-feliz .barra { animation-duration: .8s; }
.corpo { transform-box: fill-box; transform-origin: 50% 100%; animation: respira 3.2s ease-in-out infinite; }
@keyframes respira { 50% { transform: scaleY(1.03) } }
.humor-feliz .corpo { animation: pula .5s ease-in-out 2; }
@keyframes pula { 50% { transform: translateY(-8px) } }
@media (prefers-reduced-motion: reduce) { .barra, .corpo { animation: none !important; } }
</style>
