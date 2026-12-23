<script setup>
// Primeira dobra: proposta do produto + download, e a foto da galera em chamada com uma barra de chamada
// interativa (cada pessoa toca uma voz real do Vozuê).
import Icone from './Icone.vue'
import SeloEpoca from './SeloEpoca.vue'
import { tocarVoz, pararVoz, tocando } from '../composables/audio.js'
import { PERSONAS } from '../config/personas.js'
import { rotuloDownload, iconeDownload } from '../config/produto.js'
const props = defineProps({ sistema: String, nomeSistema: String })
const emit = defineEmits(['baixar'])
const CHAMADA = [
  { id: 'rafa', voz: 'robo', rotulo: 'Robô' },
  { id: 'bia', voz: 'gigante', rotulo: 'Gigante' },
  { id: 'leo', voz: 'velho', rotulo: 'Velho' },
  { id: 'duda', voz: 'esquilo', rotulo: 'Esquilo' },
  { id: 'ze', voz: 'velho-caricato', rotulo: 'Caricato' },
]
const ouvir = (v) => (tocando.value === v ? pararVoz() : tocarVoz(v))
const srcset = [640, 960, 1440].map((w) => `/cenas/grupo-${w}.webp ${w}w`).join(', ')
</script>

<template>
  <section id="inicio" class="hero" aria-labelledby="titulo-hero">
    <div class="fundo" aria-hidden="true"><div class="bolha b1"></div><div class="bolha b2"></div></div>
    <div class="miolo">
      <div class="texto">
        <SeloEpoca />
        <h1 id="titulo-hero">Mude sua voz.<br /><span class="destaque">Arranque risadas.</span></h1>
        <p class="sub">O Vozuê transforma sua voz <b>ao vivo</b>, enquanto você fala. Vire robô, gigante, vovô ou esquilo no Discord, nos jogos e nas lives, e solte o som certo na hora certa.</p>
        <div class="acoes">
          <button class="botao primario grande" @click="emit('baixar')"><Icone :nome="iconeDownload(props.sistema)" />{{ rotuloDownload(props.sistema) }}</button>
          <a class="botao secundario grande" href="#vozes"><Icone nome="play" />Ouvir as vozes</a>
        </div>
        <p class="extras"><span>Sem cadastro</span><span>Funciona offline</span><span>Leve, sem placa de vídeo</span></p>
      </div>

      <figure class="foto">
        <img :sizes="'(max-width: 999px) 100vw, 58vw'" :srcset="srcset" src="/cenas/grupo-960.webp" width="1672" height="941" fetchpriority="high" decoding="async"
          alt="Cinco amigos de headset rindo juntos diante dos computadores durante uma chamada: Rafa, Bia, Léo, Duda e Seu Zé" />
        <div class="chamada" role="group" aria-label="Chamada da galera: clique numa pessoa para ouvir a voz que ela está usando">
          <div class="chamada-topo">
            <span class="ponto" aria-hidden="true"></span><b>Chamada da galera</b><span aria-hidden="true">·</span><span>5 pessoas</span>
            <span class="dica">Clique para ouvir</span>
          </div>
          <ul>
            <li v-for="c in CHAMADA" :key="c.id">
              <button class="pessoa" :aria-pressed="tocando === c.voz" @click="ouvir(c.voz)">
                <img :src="`/personas/avatar-${c.id}.webp`" width="128" height="128" alt="" />
                <span class="quem"><b>{{ PERSONAS[c.id].nome }}</b><small>{{ c.rotulo }}</small></span>
                <span class="barras" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                <span class="sr">: ouvir a voz {{ c.rotulo }}</span>
              </button>
            </li>
          </ul>
        </div>
        <figcaption class="sr">Personas ilustrativas; as vozes são amostras reais do Vozuê.</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; padding: 7rem 0 3.5rem; overflow: hidden;
  background: radial-gradient(60% 70% at 20% 10%, rgba(var(--acento-rgb), .2), transparent 70%), linear-gradient(180deg, #1a1340 0%, var(--fundo) 100%); }
.fundo { position: absolute; inset: 0; pointer-events: none; }
.bolha { position: absolute; border-radius: 50%; filter: blur(80px); opacity: .4; }
.b1 { width: 30rem; height: 30rem; left: -12rem; top: 8rem; background: rgba(var(--acento-rgb), .45); }
.b2 { width: 26rem; height: 26rem; right: 10%; bottom: -10rem; background: rgba(var(--acento-2-rgb), .35); }
/* assimétrico: o texto segue a margem do container e a foto encosta na borda direita da tela */
.miolo { position: relative; display: grid; grid-template-columns: minmax(0, 42fr) minmax(0, 58fr); gap: clamp(2rem, 4vw, 4rem); align-items: center;
  padding-left: calc((100% - min(var(--largura), 100% - clamp(2rem, 5vw, 4rem))) / 2); }
.texto { display: grid; gap: 1.5rem; justify-items: start; padding: 1rem 0; }
h1 { font-size: clamp(2.6rem, 4.3vw, 4.6rem); }
.sub { max-width: 32rem; font-size: clamp(1.05rem, 1.35vw, 1.25rem); color: var(--fraco); }
.sub b { color: var(--texto); }
.acoes { display: flex; flex-wrap: wrap; gap: .8rem; }
.botao.grande { height: 3.75rem; padding: 0 1.8rem; font-size: 1.08rem; }
.extras { display: flex; flex-wrap: wrap; gap: .4rem 1.2rem; font-size: .92rem; color: var(--fraco); }
.extras span::before { content: '✓'; margin-right: .35rem; color: var(--acento-2); font-weight: 800; }

.foto { position: relative; margin: 0; }
.foto > img { display: block; width: 100%; height: auto; aspect-ratio: 1672 / 941; object-fit: cover; border-radius: 28px 0 0 28px; box-shadow: 0 40px 90px rgba(0, 0, 0, .45); }
.chamada { position: absolute; left: 1.25rem; right: 1.25rem; bottom: 1.25rem; max-width: 46rem; padding: .8rem .9rem; border-radius: 18px;
  background: rgba(14, 11, 30, .82); backdrop-filter: blur(14px); border: 1px solid rgba(255, 255, 255, .12); }
.chamada-topo { display: flex; align-items: center; gap: .5rem; padding: 0 .25rem .65rem; font-size: .88rem; color: var(--fraco); }
.chamada-topo b { color: var(--texto); }
.ponto { width: 9px; height: 9px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 0 4px rgba(34, 197, 94, .2); }
.dica { margin-left: auto; font-size: .8rem; }
.chamada ul { list-style: none; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .45rem; }
.pessoa { width: 100%; display: flex; align-items: center; gap: .5rem; padding: .4rem .5rem .4rem .4rem; border-radius: 12px; border: 1px solid rgba(255, 255, 255, .08);
  background: rgba(255, 255, 255, .05); cursor: pointer; text-align: left; transition: background .2s, border-color .2s; }
@media (hover: hover) { .pessoa:hover { background: rgba(255, 255, 255, .1); } }
.pessoa[aria-pressed="true"] { border-color: var(--acento-2); background: rgba(var(--acento-2-rgb), .15); }
.pessoa img { width: 2.2rem; height: 2.2rem; border-radius: 50%; flex: none; object-fit: cover; }
.quem { display: grid; min-width: 0; line-height: 1.15; }
.quem b { font-size: .84rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.quem small { font-size: .72rem; color: var(--fraco); }
.barras { margin-left: auto; display: inline-flex; align-items: center; gap: 2px; height: 14px; flex: none; }
.barras i { width: 3px; height: 100%; border-radius: 2px; background: var(--acento-2); opacity: .5; transform: scaleY(.35); }
.pessoa[aria-pressed="true"] .barras i { opacity: 1; animation: onda .7s ease-in-out infinite; }
.barras i:nth-child(2) { animation-delay: .12s } .barras i:nth-child(3) { animation-delay: .24s } .barras i:nth-child(4) { animation-delay: .36s }
@keyframes onda { 50% { transform: scaleY(1) } }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

@media (max-width: 1180px) { .barras { display: none; } }
@media (max-width: 999px) {
  .hero { padding: 6rem 0 2.5rem; }
  .miolo { grid-template-columns: minmax(0, 1fr); padding: 0; gap: 2rem; }
  .texto { width: var(--conteudo); margin-inline: auto; justify-items: center; text-align: center; padding: 0; }
  .acoes, .extras { justify-content: center; }
  .foto { width: var(--conteudo); margin-inline: auto; }
  .foto > img { border-radius: 22px; }
  .chamada { position: static; max-width: none; margin-top: .75rem; }
}
@media (max-width: 640px) {
  h1 { font-size: min(2.6rem, 10vw); }
  .chamada ul { grid-template-columns: repeat(5, minmax(4.3rem, 1fr)); overflow-x: auto; padding-bottom: .25rem; }
  .pessoa { flex-direction: column; text-align: center; gap: .3rem; padding: .5rem .3rem; }
  .quem { justify-items: center; }
  .dica { display: none; }
  .acoes { width: 100%; } .acoes .botao { flex: 1 1 100%; }
}
</style>
