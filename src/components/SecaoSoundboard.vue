<script setup>
// Mini soundboard: sons sintetizados no navegador (nada toca sozinho). Teclas 1 a 6 funcionam com a seção na tela.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import FotoPersona from './FotoPersona.vue'
import Icone from './Icone.vue'
import { tocarSom, pararSons, somAtivo, DURACAO_SOM } from '../composables/audio.js'
const PADS = [
  { id: 'buzina', nome: 'Buzina', emoji: '📯', tecla: '1' }, { id: 'sirene', nome: 'Sirene', emoji: '🚨', tecla: '2' },
  { id: 'badumtss', nome: 'Ba-dum-tss', emoji: '🥁', tecla: '3' }, { id: 'fracasso', nome: 'Fracasso', emoji: '🎺', tecla: '4' },
  { id: 'bip', nome: 'Bip de censura', emoji: '🙊', tecla: '5' }, { id: 'vitoria', nome: 'Vitória', emoji: '🏆', tecla: '6' },
]
const secao = ref(null), visivel = ref(false), apertado = ref(''), vez = ref(0)
let obs
function tocar(p) { tocarSom(p.id); vez.value++; apertado.value = p.id; setTimeout(() => { if (apertado.value === p.id) apertado.value = '' }, 160) }
function tecla(e) {
  if (!visivel.value || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.matches?.('input, textarea, select')) return
  if (e.key === 'Escape' || e.key === '0') { pararSons(); return }
  const p = PADS.find((x) => x.tecla === e.key); if (p) tocar(p)
}
onMounted(() => {
  obs = new IntersectionObserver(([it]) => { visivel.value = it.isIntersecting }, { threshold: 0.3 })
  obs.observe(secao.value); window.addEventListener('keydown', tecla)
})
onBeforeUnmount(() => { obs?.disconnect(); window.removeEventListener('keydown', tecla) })
</script>

<template>
  <section id="soundboard" ref="secao" class="secao clara soundboard" aria-labelledby="titulo-sb">
    <div class="container grade">
      <div class="texto" v-revelar>
        <span class="sobretitulo">Soundboard</span>
        <h2 id="titulo-sb">O efeito certo, <span class="destaque">na hora certa.</span></h2>
        <p class="fraco">Buzina, sirene ou aquele ba-dum-tss no meio da partida. No app, você organiza os sons em pastas, cria teclas de atalho (que funcionam até dentro do jogo) e vincula uma pasta do computador para o Vozuê pegar os áudios novos sozinho.</p>
        <p class="dica">⌨️ Teste agora: aperte as teclas <kbd>1</kbd> a <kbd>6</kbd>, ou <kbd>Esc</kbd> para parar.</p>
        <div class="persona">
          <div class="circulo"><FotoPersona nome="leo" sizes="(max-width: 880px) 1px, 240px" /></div>
          <span class="balao-leo" aria-hidden="true">🥁 Ba-dum-tss!</span>
        </div>
      </div>
      <div class="painel" v-revelar="100">
        <div class="pads" role="group" aria-label="Sons do soundboard">
          <button v-for="p in PADS" :key="p.id" class="pad" :class="{ tocando: somAtivo === p.id, apertado: apertado === p.id }"
            :aria-label="`${p.nome}, tecla ${p.tecla}`" :aria-pressed="somAtivo === p.id" :aria-keyshortcuts="p.tecla" @click="tocar(p)">
            <kbd aria-hidden="true">{{ p.tecla }}</kbd>
            <span class="emoji" aria-hidden="true">{{ p.emoji }}</span>
            <b>{{ p.nome }}</b>
            <span class="tempo" aria-hidden="true">{{ DURACAO_SOM[p.id].toLocaleString('pt-BR') }} s</span>
            <span v-if="somAtivo === p.id" :key="vez" class="barra" :style="{ animationDuration: DURACAO_SOM[p.id] + 's' }" aria-hidden="true"></span>
          </button>
        </div>
        <div class="rodape-pads">
          <span class="agora" role="status">{{ somAtivo ? `Tocando: ${PADS.find((p) => p.id === somAtivo).nome}` : 'Nenhum som tocando' }}</span>
          <button class="parar" :disabled="!somAtivo" @click="pararSons"><Icone nome="parar" />Parar sons</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grade { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: clamp(2rem, 5vw, 4rem); align-items: center; }
.texto { display: grid; gap: 1.1rem; }
.texto p { font-size: 1.08rem; }
.dica { font-weight: 600; }
kbd { display: inline-grid; place-items: center; min-width: 1.7rem; height: 1.7rem; padding: 0 .4rem; border-radius: 8px; background: #fff; border: 1px solid #d8cfc2; box-shadow: 0 2px 0 #d8cfc2; font: 700 .82rem var(--fonte); color: #1b1838; }
.persona { position: relative; width: 15rem; margin-top: .5rem; }
.circulo { position: relative; width: 15rem; height: 15rem; border-radius: 50%; overflow: hidden; background: radial-gradient(circle at 50% 35%, #2fb5aa, #0f6f68); }
.circulo :deep(.foto-persona) { position: absolute; left: 50%; top: 8%; width: 92%; transform: translateX(-50%); }
.balao-leo { position: absolute; right: -3.5rem; top: .8rem; padding: .3rem .65rem; border-radius: 99px; background: #fff; color: #1b1838; font-weight: 700; font-size: .78rem; box-shadow: 0 6px 16px rgba(0, 0, 0, .15); }
.painel { display: grid; gap: .9rem; }
.pads { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .8rem; }
.pad { position: relative; display: grid; justify-items: center; align-content: center; gap: .2rem; min-height: 8.5rem; padding: 1rem .5rem; border: 2px solid transparent; border-radius: 22px; cursor: pointer; color: #1b1838;
  background: #fff; box-shadow: 0 6px 0 #e6ddd1, 0 14px 30px rgba(27, 24, 56, .08); transition: transform .12s, box-shadow .12s, background .2s, border-color .2s; overflow: hidden; }
.pad:hover { transform: translateY(-2px); border-color: rgba(var(--acento-rgb), .35); }
.pad.apertado { transform: translateY(5px); box-shadow: 0 1px 0 #e6ddd1, 0 6px 16px rgba(27, 24, 56, .08); }
.pad:focus-visible { outline: 3px solid var(--acento); outline-offset: 3px; }
.pad.tocando { background: var(--acento-botao); color: var(--sobre-acento); }
.pad .emoji { font-size: clamp(1.9rem, 3.5vw, 2.6rem); }
.pad.tocando .emoji { animation: sacode .25s ease-in-out infinite alternate; }
@keyframes sacode { from { transform: rotate(-8deg) scale(1.08) } to { transform: rotate(8deg) scale(1.08) } }
.pad b { font-size: .98rem; line-height: 1.2; text-align: center; }
.pad .tempo { font-size: .75rem; color: #6b6585; }
.pad.tocando .tempo { color: inherit; opacity: .85; }
.pad kbd { position: absolute; top: .6rem; right: .6rem; }
.barra { position: absolute; left: 0; bottom: 0; height: 5px; width: 100%; background: rgba(255, 255, 255, .85); transform-origin: 0 50%; animation: progresso linear forwards; }
@keyframes progresso { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.rodape-pads { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .3rem .2rem; }
.agora { font-size: .9rem; font-weight: 600; color: #4a4566; }
.parar { display: inline-flex; align-items: center; gap: .4rem; height: 2.6rem; padding: 0 1rem; border-radius: 99px; border: 1px solid #d8cfc2; background: #fff; color: #1b1838; font-weight: 700; cursor: pointer; }
.parar:disabled { opacity: .5; cursor: default; }
.parar:not(:disabled):hover { border-color: var(--acento); }
.parar:focus-visible { outline: 3px solid var(--acento); outline-offset: 2px; }
@media (max-width: 880px) { .grade { grid-template-columns: minmax(0, 1fr); } .persona { display: none; } }
@media (max-width: 420px) { .pads { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (prefers-reduced-motion: reduce) { .barra { animation: none; transform: none; } }
</style>
