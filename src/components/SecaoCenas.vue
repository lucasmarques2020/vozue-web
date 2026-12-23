<script setup>
// Casos de uso com fotografias (personas fictícias geradas por IA) + um elemento da interface do Vozuê por cima,
// posicionado longe dos rostos. Os balões e a mensagem tocam amostras reais do motor do Vozuê.
import { ref } from 'vue'
import Icone from './Icone.vue'
import { tocarVoz, pararVoz, tocando } from '../composables/audio.js'
import { usarPerto } from '../composables/perto.js'
const CENAS = [
  { id: 'amigas', titulo: 'Para jogar com os amigos', quem: 'Bia e a galera',
    texto: 'Entre na partida de Gigante, troque para Esquilo com uma tecla e veja a call inteira perder o fôlego de tanto rir.',
    alt: 'Duas amigas de headset rindo alto diante do computador durante uma partida',
    tipo: 'voz', baloes: [{ voz: 'gigante', t: 'Gigante', e: '🗿' }, { voz: 'esquilo', t: 'Esquilo', e: '🐿️' }, { voz: 'demonio', t: 'Demônio', e: '😈' }] },
  { id: 'live', titulo: 'Para fazer live', quem: 'Bia e Duda',
    texto: 'Voz de Robô nos momentos épicos, apresentador animado na abertura e sons com atalho. No OBS, é só escolher o Vozuê como microfone.',
    alt: 'Bia e Duda gravando uma live, rindo diante dos microfones e monitores',
    tipo: 'live', baloes: [{ voz: 'robo', t: 'Robô', e: '🤖' }, { voz: 'apresentador', t: 'Apresentador', e: '🎤' }, { voz: 'alienigena', t: 'Alienígena', e: '👽' }] },
  { id: 'ze-celular', titulo: 'Para o grupo da família', quem: 'Seu Zé',
    texto: 'Grave um áudio com voz de vovô, de vovó ou de personagem e mande no grupo. No Android também dá para gravar e compartilhar.',
    alt: 'Seu Zé, de boina e headset, rindo enquanto grava um áudio no celular',
    tipo: 'audio', audio: { voz: 'velho', dur: '0:02' }, baloes: [{ voz: 'velha', t: 'Velha', e: '👵' }, { voz: 'velho-caricato', t: 'Caricato', e: '👴' }] },
]
const srcset = (id) => [640, 960, 1440].map((w) => `/cenas/${id}-${w}.webp ${w}w`).join(', ')
const ouvir = (v) => (tocando.value === v ? pararVoz() : tocarVoz(v))
const alvos = CENAS.map(() => ref(null))
const perto = alvos.map((a) => usarPerto(a, '400px'))
</script>

<template>
  <section id="cenas" class="secao cenas" aria-labelledby="titulo-cenas">
    <div class="container">
      <div class="cabecalho-secao" v-revelar>
        <span class="sobretitulo">Quem usa, se diverte</span>
        <h2 id="titulo-cenas">Uma voz para <span class="destaque">cada momento.</span></h2>
      </div>
      <div class="lista">
        <article v-for="(c, i) in CENAS" :key="c.id" class="cena" :class="{ invertida: i % 2 }">
          <figure :ref="(el) => (alvos[i].value = el)" class="foto" v-revelar>
            <div class="moldura">
              <img v-if="perto[i].value" :sizes="'(max-width: 880px) 100vw, 62vw'" :srcset="srcset(c.id)" :src="`/cenas/${c.id}-960.webp`" width="1448" height="1086" decoding="async" :alt="c.alt" />
            </div>

            <div v-if="c.tipo === 'voz'" class="cartao-ui canto-dir">
              <span class="ui-topo"><span class="mini-logo" aria-hidden="true"></span>Vozuê · escolha a voz</span>
              <div class="baloes"><button v-for="b in c.baloes" :key="b.voz" class="balao" :aria-pressed="tocando === b.voz" @click="ouvir(b.voz)"><span aria-hidden="true">{{ b.e }}</span> {{ b.t }}<span class="sr"> (ouvir)</span></button></div>
            </div>

            <div v-else-if="c.tipo === 'live'" class="cartao-ui topo-meio">
              <span class="ao-vivo"><i aria-hidden="true"></i>Ao vivo</span>
              <div class="baloes"><button v-for="b in c.baloes" :key="b.voz" class="balao" :aria-pressed="tocando === b.voz" @click="ouvir(b.voz)"><span aria-hidden="true">{{ b.e }}</span> {{ b.t }}<span class="sr"> (ouvir)</span></button></div>
            </div>

            <div v-else class="cartao-ui canto-esq">
              <button class="msg-audio" :aria-pressed="tocando === c.audio.voz" @click="ouvir(c.audio.voz)">
                <span class="play"><Icone :nome="tocando === c.audio.voz ? 'parar' : 'play'" /></span>
                <span class="ondas" aria-hidden="true"><i v-for="n in 22" :key="n" :style="{ height: 25 + Math.abs(Math.sin(n * 1.7)) * 75 + '%' }"></i></span>
                <span class="dur">{{ c.audio.dur }}</span><span class="sr">Ouvir a mensagem de áudio com voz de Velho</span>
              </button>
              <div class="baloes"><button v-for="b in c.baloes" :key="b.voz" class="balao" :aria-pressed="tocando === b.voz" @click="ouvir(b.voz)"><span aria-hidden="true">{{ b.e }}</span> {{ b.t }}<span class="sr"> (ouvir)</span></button></div>
            </div>
          </figure>
          <div class="texto" v-revelar="100">
            <span class="quem">{{ c.quem }}</span>
            <h3>{{ c.titulo }}</h3>
            <p class="fraco">{{ c.texto }}</p>
          </div>
        </article>
      </div>
      <p class="nota fraco">As pessoas das fotos são personas fictícias criadas para ilustração. Os balões tocam amostras reais do Vozuê.</p>
    </div>
  </section>
</template>

<style scoped>
.cenas { background: var(--fundo); overflow: hidden; }
.lista { display: grid; gap: clamp(3rem, 7vw, 5.5rem); }
.cena { display: grid; grid-template-columns: minmax(0, 62fr) minmax(0, 38fr); gap: clamp(1.75rem, 4vw, 4rem); align-items: center; }
.cena.invertida { grid-template-columns: minmax(0, 38fr) minmax(0, 62fr); }
.cena.invertida .foto { order: 2; }
.foto { position: relative; margin: 0; }
.moldura { aspect-ratio: 1448 / 1086; border-radius: 20px; overflow: hidden; background: #1d1838; box-shadow: 0 30px 70px rgba(0, 0, 0, .4); }
.moldura img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cartao-ui { position: absolute; display: grid; gap: .55rem; padding: .8rem; border-radius: 14px; background: rgba(14, 11, 30, .8); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, .12); }
.canto-dir { right: 4%; bottom: 5%; }
.canto-esq { left: 4%; bottom: 5%; }
.topo-meio { left: 50%; top: 5%; transform: translateX(-50%); justify-items: center; }
.ui-topo { display: flex; align-items: center; gap: .45rem; font-size: .78rem; font-weight: 700; color: var(--fraco); }
.mini-logo { width: 1rem; height: 1rem; border-radius: 4px; background: linear-gradient(135deg, var(--acento), var(--acento-2)); }
.ao-vivo { display: inline-flex; align-items: center; gap: .4rem; padding: .2rem .6rem; border-radius: 6px; background: #dc2626; font-size: .75rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.ao-vivo i { width: 7px; height: 7px; border-radius: 50%; background: #fff; animation: pisca 1.2s steps(2) infinite; }
@keyframes pisca { 50% { opacity: .25 } }
.baloes { display: flex; flex-wrap: wrap; gap: .4rem; }
.balao { padding: .45rem .8rem; border: 0; border-radius: 99px; background: #fff; color: #1b1838; font-weight: 700; font-size: .86rem; cursor: pointer; transition: background .2s, transform .15s; }
.balao:hover { transform: translateY(-2px); }
.balao[aria-pressed="true"] { background: var(--acento-botao); color: var(--sobre-acento); }
.msg-audio { display: flex; align-items: center; gap: .6rem; width: min(19rem, 100%); padding: .5rem .8rem .5rem .5rem; border: 0; border-radius: 18px 18px 18px 6px; background: #fff; color: #1b1838; cursor: pointer; }
.msg-audio .play { flex: none; width: 2.3rem; height: 2.3rem; display: grid; place-items: center; border-radius: 50%; background: var(--acento-botao); color: var(--sobre-acento); }
.ondas { flex: 1; display: flex; align-items: center; gap: 2px; height: 1.5rem; }
.ondas i { flex: 1; border-radius: 2px; background: #b9b3cd; }
.msg-audio[aria-pressed="true"] .ondas i { background: var(--acento); }
.dur { font-size: .8rem; font-weight: 700; color: #5d5878; }
.texto { display: grid; gap: .75rem; }
.quem { font-size: .78rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--acento-2); }
.texto h3 { font-size: clamp(1.8rem, 3vw, 2.6rem); font-weight: 800; line-height: 1.05; }
.texto p { font-size: 1.12rem; max-width: 28rem; }
.nota { margin-top: 2.5rem; font-size: .82rem; text-align: center; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 880px) {
  .cena, .cena.invertida { grid-template-columns: minmax(0, 1fr); gap: 1.25rem; }
  .cena.invertida .foto { order: 0; }
  .cartao-ui { position: static; transform: none; margin-top: .6rem; justify-items: start; }
}
@media (prefers-reduced-motion: reduce) { .ao-vivo i { animation: none; } }
</style>
