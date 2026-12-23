<script setup>
import Icone from './Icone.vue'
import { LATENCIA, SISTEMAS, STATUS } from '../config/produto.js'
import { statusDe } from '../config/links.js'
const ITENS = [
  { icone: 'fone', titulo: 'Chamadas com os amigos', texto: 'Escolha o microfone do Vozuê no Discord, no Meet ou no app que você usa, e todo mundo ouve a voz transformada.' },
  { icone: 'jogo', titulo: 'Partidas online', texto: 'Zoeira no chat de voz do jogo, com atalhos globais para trocar de voz e soltar sons sem sair da partida.' },
  { icone: 'live', titulo: 'Lives e vídeos', texto: 'Use como microfone no OBS e em programas de gravação. Vozes de personagem para dar vida ao conteúdo.' },
  { icone: 'gravar', titulo: 'Áudios para mandar', texto: 'Grave com a voz modificada e compartilhe. No celular, é o jeito mais rápido de zoar o grupo.' },
  { icone: 'raio', titulo: 'Leve e rápido', texto: `Atraso de ${LATENCIA.faixa} (${LATENCIA.onde}) e sem precisar de placa de vídeo. Redução de ruído e volume automático incluídos.` },
  { icone: 'escudo', titulo: 'Sua voz fica com você', texto: 'O efeito é aplicado no seu aparelho, sem IA e sem servidor. O Vozuê não envia sua voz nem suas gravações para a internet.' },
]
</script>

<template>
  <section id="onde" class="secao clara onde">
    <div class="container">
      <div class="cabecalho-secao centro" v-revelar>
        <span class="sobretitulo">Onde usar</span>
        <h2>Funciona onde <span class="destaque">a diversão acontece.</span></h2>
      </div>
      <div class="cartoes">
        <article v-for="(it, i) in ITENS" :key="it.titulo" class="cartao" v-revelar="i * 80">
          <span class="ic"><Icone :nome="it.icone" /></span>
          <h3>{{ it.titulo }}</h3>
          <p class="fraco">{{ it.texto }}</p>
        </article>
      </div>
      <div class="sistemas" v-revelar>
        <a v-for="(s, id) in SISTEMAS" :key="id" href="#download"><Icone :nome="s.icone" />{{ s.nome }}<small v-if="statusDe(s) !== 'pronto'">{{ STATUS[statusDe(s)].rotulo }}</small></a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cartoes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; }
.cartao { display: grid; gap: .6rem; align-content: start; padding: 1.5rem; border-radius: 26px; background: #fff; box-shadow: 0 1px 0 #ece4da, 0 20px 40px rgba(27, 24, 56, .06); transition: transform .3s, box-shadow .3s; }
.cartao:hover { transform: translateY(-6px) rotate(-.4deg); box-shadow: 0 1px 0 #ece4da, 0 30px 60px rgba(27, 24, 56, .12); }
.ic { width: 3.2rem; height: 3.2rem; display: grid; place-items: center; border-radius: 16px; background: rgba(var(--acento-rgb), .12); color: var(--acento); font-size: 1.3rem; }
.sistemas { display: flex; flex-wrap: wrap; justify-content: center; gap: .8rem 2rem; margin-top: 2.5rem; font-weight: 700; font-size: 1.05rem; color: #4a4566; }
.sistemas a { display: inline-flex; align-items: center; gap: .5rem; text-decoration: none; padding: .3rem .2rem; border-radius: 8px; }
.sistemas a:hover { color: #1b1838; }
.sistemas a:focus-visible { outline: 3px solid var(--acento); outline-offset: 3px; }
.sistemas small { font-size: .7rem; font-weight: 700; text-transform: uppercase; padding: .1rem .45rem; border-radius: 99px; background: #ece6dd; color: #5d5878; }
@media (max-width: 880px) { .cartoes { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
@media (max-width: 560px) { .cartoes { grid-template-columns: minmax(0, 1fr); } }
</style>
