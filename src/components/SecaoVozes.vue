<script setup>
// Demonstração: escolha uma voz e compare a fala ORIGINAL (entrada sem efeito) com a versão TRANSFORMADA pelo motor do Vozuê.
// Os dois arquivos de cada voz são reais (public/audio/original/<id>.mp3 e public/audio/<id>.mp3). Processamento clássico (DSP), sem IA.
import { ref, computed } from 'vue'
import OndaAoVivo from './OndaAoVivo.vue'
import Icone from './Icone.vue'
import { tocarVoz, pausarVoz, continuarVoz, preCarregar, player } from '../composables/audio.js'
import { VERSAO } from '../config/produto.js'
const VOZES = [
  { id: 'velho', frase: 'Olá, meu neto, tudo bem com você?', nome: 'Velho', emoji: '🧓', desc: 'Ancião sábio e calmo' },
  { id: 'velho-caricato', frase: 'Ô menino, desce daí que você vai cair!', nome: 'Velho caricato', emoji: '👴', desc: 'Velhinho agitado' },
  { id: 'velha', frase: 'Vem cá, meu bem, a vovó fez bolo de fubá!', nome: 'Velha', emoji: '👵', desc: 'Vovó contadora de histórias' },
  { id: 'mulher', frase: 'Oi, gente! Bora jogar mais uma partida?', nome: 'Mulher', emoji: '👩', desc: 'Voz feminina' },
  { id: 'robo', frase: 'Bip bop. Sistema de voz ativado. Olá, humano.', nome: 'Robô', emoji: '🤖', desc: 'Metálico e preciso' },
  { id: 'esquilo', frase: 'Eu falo muito rápido, ha ha ha!', nome: 'Esquilo', emoji: '🐿️', desc: 'Agudinho de desenho' },
  { id: 'gigante', frase: 'Eu sou muito grande, ha ha ha!', nome: 'Gigante', emoji: '🗿', desc: 'Enorme e grave' },
  { id: 'demonio', frase: 'Eu sou muito assustador...', nome: 'Demônio', emoji: '😈', desc: 'Grave e sombrio' },
  { id: 'alienigena', frase: 'Saudações, terráqueos! Viemos em paz.', nome: 'Alienígena', emoji: '👽', desc: 'Oscilante e espacial' },
  { id: 'radio', frase: 'Alô, alô, ouvintes! Estamos no ar!', nome: 'Rádio antigo', emoji: '📻', desc: 'Chiado de rádio AM' },
  { id: 'apresentador', frase: 'Boa noite, auditório! Vamos começar o show!', nome: 'Apresentador', emoji: '🎤', desc: 'Animado de auditório' },
  { id: 'cantor', frase: 'Lá, lá, lá! Eu canto até no banho!', nome: 'Cantor de meme', emoji: '🎶', desc: 'Nasal e cantado' },
  { id: 'original', frase: 'Oi! Essa é a minha voz normal, sem efeito nenhum.', nome: 'Normal', emoji: '🎙️', desc: 'Só limpeza de ruído' },
]
const ativa = ref('velho')
const versao = ref('efeito')
const atual = computed(() => VOZES.find((v) => v.id === ativa.value))
const palavras = computed(() => atual.value.frase.split(' '))
const meu = computed(() => player.id === ativa.value && player.versao === versao.value)
const estado = computed(() => (meu.value ? player.estado : 'parado'))
const progresso = computed(() => (meu.value && player.dur ? player.pos / player.dur : 0))
const lidas = computed(() => (estado.value === 'parado' && progresso.value === 0 ? 0 : Math.ceil(progresso.value * (palavras.value.length + 0.3))))
const tempo = (s) => `0:${String(Math.floor(s || 0)).padStart(2, '0')}`
const status = computed(() => ({
  carregando: 'Carregando a amostra…',
  tocando: versao.value === 'original' ? 'Tocando: original, sem efeito' : `Tocando: voz ${atual.value.nome}`,
  pausado: 'Pausado',
  erro: player.erro === 'indisponivel' ? 'Esta amostra ainda não está disponível.' : 'Não foi possível carregar o áudio.',
  parado: 'Pronto para tocar',
}[estado.value]))

function escolher(v) { ativa.value = v.id; versao.value = 'efeito'; tocarVoz(v.id, 'efeito') }
function trocarVersao(vs) { versao.value = vs; tocarVoz(ativa.value, vs) }
function alternar() {
  if (estado.value === 'tocando') pausarVoz()
  else if (estado.value === 'pausado') continuarVoz()
  else tocarVoz(ativa.value, versao.value)
}
function reiniciar() { tocarVoz(ativa.value, versao.value) }
function aquecer(v) { preCarregar(v.id); preCarregar(v.id, 'original') }
</script>

<template>
  <section id="vozes" class="secao vozes" aria-labelledby="titulo-vozes">
    <div class="container">
      <div class="cabecalho-secao centro" v-revelar>
        <span class="sobretitulo">Experimente aqui mesmo</span>
        <h2 id="titulo-vozes">Ouça o <span class="destaque">antes e o depois.</span></h2>
        <p class="fraco">Escolha sua voz e compare a fala original com a versão transformada. Uma voz para cada momento, e no app tem ainda mais.</p>
      </div>
      <div class="app cresce-ao-rolar" role="group" aria-label="Demonstração das vozes do Vozuê">
        <div class="barra-app" aria-hidden="true"><i></i><i></i><i></i><span>Vozuê</span></div>
        <div class="corpo-app">
          <div class="palco">
            <div class="voz-ativa">
              <span class="emoji-grande" aria-hidden="true">{{ atual.emoji }}</span>
              <div><small>VOZ ESCOLHIDA</small><b>{{ atual.nome }}</b></div>
              <span class="selo-dsp" title="Efeitos de áudio tradicionais, sem inteligência artificial">DSP clássico · sem IA</span>
            </div>

            <div class="comparar" role="radiogroup" aria-label="Versão do áudio">
              <button role="radio" :aria-checked="versao === 'original'" @click="trocarVersao('original')"><span class="rot">Original</span><small>sem efeito</small></button>
              <span class="seta" aria-hidden="true">→</span>
              <button role="radio" :aria-checked="versao === 'efeito'" @click="trocarVersao('efeito')"><span class="rot">Com efeito</span><small>{{ atual.nome }}</small></button>
            </div>

            <div class="onda-area"><OndaAoVivo /></div>

            <p class="legenda" aria-hidden="true">
              <template v-for="(p, i) in palavras" :key="i"><span class="palavra" :class="{ lida: i < lidas }">{{ p }}</span>{{ ' ' }}</template>
            </p>

            <div class="controles">
              <button class="ctrl principal" :aria-label="estado === 'tocando' ? 'Pausar' : 'Tocar'" :disabled="estado === 'carregando'" @click="alternar">
                <span v-if="estado === 'carregando'" class="girando" aria-hidden="true"></span>
                <Icone v-else :nome="estado === 'tocando' ? 'pausa' : 'play'" />
              </button>
              <button class="ctrl" aria-label="Recomeçar do início" @click="reiniciar"><Icone nome="reiniciar" /></button>
              <div class="trilha" role="progressbar" aria-label="Progresso do áudio" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(progresso * 100)">
                <i :style="{ transform: `scaleX(${progresso})` }"></i>
              </div>
              <span class="tempo">{{ tempo(meu ? player.pos : 0) }} / {{ tempo(meu ? player.dur : 0) }}</span>
            </div>
            <p class="status" :class="estado" role="status">{{ status }}<button v-if="estado === 'erro' && player.erro !== 'indisponivel'" class="tentar" @click="reiniciar">Tentar de novo</button></p>
          </div>

          <div class="grade-vozes">
            <button v-for="v in VOZES" :key="v.id" class="voz" :class="{ ativa: ativa === v.id, falando: ativa === v.id && estado === 'tocando' }" :aria-pressed="ativa === v.id"
              @click="escolher(v)" @pointerenter="aquecer(v)" @focus="aquecer(v)">
              <span class="emoji" aria-hidden="true">{{ v.emoji }}</span><b>{{ v.nome }}</b><small>{{ v.desc }}</small>
            </button>
          </div>
        </div>
      </div>
      <p class="nota fraco">Como as amostras foram feitas: uma voz sintética de teste falou cada frase (o "original") e o motor do Vozuê {{ VERSAO }} aplicou o efeito, com DSP clássico, sem IA. No app, o efeito é aplicado na sua voz, ao vivo.</p>
    </div>
  </section>
</template>

<style scoped>
.vozes { background: linear-gradient(180deg, var(--fundo) 0%, var(--fundo-2) 100%); }
.app { border-radius: 28px; overflow: hidden; background: #fbf8f4; color: #1b1838; box-shadow: 0 40px 100px rgba(0, 0, 0, .45), 0 0 0 1px rgba(255, 255, 255, .08); }
.barra-app { display: flex; align-items: center; gap: .45rem; height: 2.4rem; padding: 0 1rem; background: #efe9e2; font-weight: 700; font-size: .85rem; color: #5d5878; }
.barra-app i { width: 11px; height: 11px; border-radius: 50%; background: #ff5f57; } .barra-app i:nth-child(2) { background: #febc2e } .barra-app i:nth-child(3) { background: #28c840 }
.barra-app span { margin-left: .75rem; }
.corpo-app { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 1.25rem; padding: 1.25rem; }
.palco { display: grid; grid-template-columns: minmax(0, 1fr); gap: .9rem; align-content: start; min-width: 0; padding: 1.25rem; border-radius: 22px; background: #fff; box-shadow: 0 1px 0 rgba(0, 0, 0, .06); }
.voz-ativa { display: flex; align-items: center; gap: .9rem; flex-wrap: wrap; }
.emoji-grande { width: 3.6rem; height: 3.6rem; display: grid; place-items: center; font-size: 2.1rem; border-radius: 16px; background: rgba(var(--acento-rgb), .12); }
.voz-ativa > div { flex: 1; min-width: 0; }
.voz-ativa b { overflow-wrap: break-word; }
.voz-ativa small { display: block; font-size: .7rem; letter-spacing: .1em; color: #6b6585; font-weight: 700; }
.voz-ativa b { font: 800 1.45rem var(--fonte-titulo); }
.selo-dsp { margin-left: auto; max-width: 100%; font-size: .72rem; font-weight: 800; padding: .35rem .7rem; border-radius: 99px; background: #e9f7f4; color: #0b5e55; }
.comparar { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: .5rem; }
.comparar button { display: grid; justify-items: start; gap: 0; padding: .7rem .9rem; border-radius: 16px; border: 2px solid #e8e2da; background: #f8f5f0; cursor: pointer; text-align: left; transition: border-color .2s, background .2s; }
.comparar button:hover { border-color: #cfc6ba; }
.comparar button[aria-checked="true"] { border-color: var(--acento); background: #fff; box-shadow: 0 6px 16px rgba(var(--acento-rgb), .15); }
.comparar .rot { font-weight: 800; font-size: .98rem; }
.comparar small { font-size: .78rem; color: #6b6585; }
.seta { color: #8a84a6; font-weight: 800; }
.onda-area { height: 7.5rem; padding: .6rem; border-radius: 16px; background: #f6f1ea; }
.legenda { font: 600 1.2rem/1.35 var(--fonte-titulo); overflow-wrap: break-word; color: #a49eb8; min-height: 2.7em; }

.legenda .lida { color: #1b1838; transition: color .12s; }
.controles { display: flex; align-items: center; gap: .6rem; }
.ctrl { flex: none; width: 2.75rem; height: 2.75rem; display: grid; place-items: center; border-radius: 50%; border: 0; background: #f1ece5; color: #1b1838; cursor: pointer; transition: background .2s, transform .15s; }
.ctrl:hover { background: #e7e0d6; } .ctrl:active { transform: scale(.94); }
.ctrl.principal { width: 3.25rem; height: 3.25rem; background: var(--acento-botao); color: var(--sobre-acento); box-shadow: 0 8px 20px rgba(var(--acento-rgb), .35); }
.ctrl:disabled { cursor: progress; }
.girando { width: 1.2rem; height: 1.2rem; border-radius: 50%; border: 3px solid currentColor; border-right-color: transparent; animation: gira .8s linear infinite; }
@keyframes gira { to { transform: rotate(360deg) } }
.trilha { flex: 1; height: .45rem; border-radius: 99px; background: #ece6dd; overflow: hidden; }
.trilha i { display: block; height: 100%; background: linear-gradient(90deg, var(--acento), var(--acento-2)); transform-origin: 0 50%; }
.tempo { flex: none; font-size: .85rem; font-weight: 700; color: #5d5878; font-variant-numeric: tabular-nums; }
.status { font-size: .85rem; color: #5d5878; min-height: 1.3em; display: flex; gap: .6rem; align-items: center; }
.status.erro { color: #b42318; }
.tentar { border: 0; background: none; font-weight: 700; text-decoration: underline; cursor: pointer; color: inherit; }
.grade-vozes { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(9rem, 42%), 1fr)); gap: .55rem; align-content: start; }
.voz { position: relative; display: grid; justify-items: start; gap: .05rem; padding: .8rem .85rem; text-align: left; border-radius: 16px; border: 2px solid transparent; background: #f3efe9; cursor: pointer;
  transition: transform .2s, border-color .2s, background .2s, box-shadow .2s; }
.voz:hover { transform: translateY(-2px); background: #fff; box-shadow: 0 8px 20px rgba(27, 24, 56, .1); }
.voz.ativa { border-color: var(--acento); background: #fff; }
.voz .emoji { font-size: 1.5rem; }
.voz b { font-size: .93rem; }
.voz small { font-size: .74rem; color: #5d5878; line-height: 1.3; }
.voz.falando .emoji { animation: fala .35s ease-in-out infinite alternate; }
@keyframes fala { to { transform: scale(1.15) rotate(-6deg) } }
.app button:focus-visible { outline: 3px solid var(--acento); outline-offset: 2px; }
.nota { max-width: 46rem; margin: 1.25rem auto 0; text-align: center; font-size: .88rem; }
@media (max-width: 880px) { .corpo-app { grid-template-columns: minmax(0, 1fr); padding: .75rem; } .palco { padding: 1rem; } .grade-vozes { grid-template-columns: repeat(auto-fill, minmax(min(8.2rem, 42%), 1fr)); } }
</style>
