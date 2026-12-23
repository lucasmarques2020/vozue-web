<script setup>
// Loja do Vozuê (SIMULADA): vitrine de vozes, temas, sons e pacotes criados pela comunidade.
// Nada aqui compra ou baixa de verdade ainda. Plano completo em vozue/docs/LOJA-MARKETPLACE.md.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { usarModal } from '../composables/modal.js'
import Icone from './Icone.vue'
import { CATEGORIAS, ITENS, formatarPreco } from '../config/loja.js'
import { tocarVoz, tocarSom, tocando } from '../composables/audio.js'

const categoria = ref('tudo'), busca = ref(''), ordem = ref('destaques'), aberto = ref(null), aviso = ref('')
const lista = computed(() => {
  const q = busca.value.trim().toLowerCase()
  let l = ITENS.filter((i) => (categoria.value === 'tudo' || i.tipo === categoria.value) && (!q || (i.nome + ' ' + i.autor + ' ' + i.descricao).toLowerCase().includes(q)))
  if (ordem.value === 'destaques') l = [...l].sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0))
  if (ordem.value === 'preco') l = [...l].sort((a, b) => a.preco - b.preco)
  if (ordem.value === 'gratis') l = l.filter((i) => !i.preco)
  return l
})
const destaques = ITENS.filter((i) => i.destaque)
const botaoFechar = ref(null)
usarModal(aberto, botaoFechar)
const esc = (e) => { if (e.key === 'Escape') aberto.value = null }
onMounted(() => window.addEventListener('keydown', esc))
onBeforeUnmount(() => window.removeEventListener('keydown', esc))
const nomeTipo = { voz: 'Voz', tema: 'Tema', som: 'Sons', pacote: 'Pacote' }
function ouvir(i) { if (i.demo) tocarVoz(i.demo); else if (i.som) tocarSom(i.som) }
function obter(i) { aviso.value = `A loja ainda está em construção. Em breve você poderá ${i.preco ? 'comprar' : 'baixar'} “${i.nome}” direto no Vozuê.`; setTimeout(() => (aviso.value = ''), 3500) }
</script>

<template>
  <div id="conteudo" class="loja" tabindex="-1">
    <section class="topo-loja">
      <div class="container">
        <span class="selo-previa">Prévia · loja em construção</span>
        <h1>Loja do <span class="destaque">Vozuê</span></h1>
        <p class="fraco">Assim vai ser a loja de vozes, temas, sons e pacotes da comunidade. Por enquanto é só uma prévia: os itens, autores e preços abaixo são exemplos.</p>
        <div class="busca"><input v-model="busca" type="search" placeholder="Buscar vozes, temas, sons…" aria-label="Buscar na loja" /></div>
      </div>
    </section>

    <section class="container vitrine">
      <h2 class="titulo-bloco">Em destaque</h2>
      <div class="destaques">
        <button v-for="i in destaques" :key="i.id" class="destaque-card" @click="aberto = i" :style="i.cores ? { '--c1': i.cores[0], '--c2': i.cores[1] } : null">
          <span class="emoji">{{ i.emoji }}</span>
          <span class="info"><small>{{ nomeTipo[i.tipo] }} · {{ i.autor }}</small><b>{{ i.nome }}</b><span>{{ formatarPreco(i.preco) }}</span></span>
        </button>
      </div>

      <div class="barra">
        <div class="chips" role="tablist">
          <button v-for="c in CATEGORIAS" :key="c.id" role="tab" :aria-selected="categoria === c.id" @click="categoria = c.id">{{ c.nome }}</button>
        </div>
        <select v-model="ordem" aria-label="Ordenar">
          <option value="destaques">Destaques primeiro</option><option value="preco">Menor preço</option><option value="gratis">Só grátis</option>
        </select>
      </div>

      <TransitionGroup name="grade" tag="div" class="grade">
        <article v-for="i in lista" :key="i.id" class="card" tabindex="0" :aria-label="`${i.nome}, ${nomeTipo[i.tipo]}, ${formatarPreco(i.preco)}. Abrir detalhes`" @click="aberto = i" @keydown.enter.self="aberto = i">
          <div class="capa" :class="i.tipo" :style="i.cores ? { '--c1': i.cores[0], '--c2': i.cores[1], '--c3': i.cores[2] } : null">
            <span class="emoji">{{ i.emoji }}</span>
            <span v-if="i.cores" class="paleta"><i v-for="c in i.cores" :key="c" :style="{ background: c }"></i></span>
            <button v-if="i.demo || i.som" class="ouvir" :class="{ ativo: tocando === i.demo || tocando === 'som:' + i.som }" @click.stop="ouvir(i)" :aria-label="`Ouvir ${i.nome}`"><Icone nome="play" /></button>
          </div>
          <div class="corpo">
            <small>{{ nomeTipo[i.tipo] }}</small>
            <h3>{{ i.nome }}</h3>
            <span class="autor">por {{ i.autor }}</span>
            <div class="rodape-card"><span>Exemplo</span><b :class="{ gratis: !i.preco }">{{ formatarPreco(i.preco) }}</b></div>
          </div>
        </article>
      </TransitionGroup>
      <p v-if="!lista.length" class="vazio fraco">Nada encontrado com esse filtro.</p>
    </section>

    <section class="container vender">
      <div class="vender-caixa">
        <div>
          <h2>Crie, compartilhe <span class="destaque-claro">e venda.</span></h2>
          <small class="planejado">Planejado</small>
          <p>A ideia é que qualquer pessoa possa criar uma conta, publicar suas vozes, temas e sons e escolher se são grátis ou pagos.</p>
        </div>
        <ol class="passos">
          <li><b>1</b>Crie no app: ajuste uma voz, monte um tema ou junte seus sons.</li>
          <li><b>2</b>Exporte e publique na loja com fotos, prévia e preço.</li>
          <li><b>3</b>Receba a cada download pago, direto na sua conta.</li>
        </ol>
        <button class="botao claro" @click="obter({ nome: 'sua conta de criador', preco: 0 })">Quero ser criador (em breve)</button>
      </div>
    </section>

    <Transition name="janela">
      <div v-if="aberto" class="fundo-janela" @click.self="aberto = null">
        <div class="janela" role="dialog" aria-modal="true" :aria-label="aberto.nome">
          <button ref="botaoFechar" class="fechar" aria-label="Fechar" @click="aberto = null"><Icone nome="fechar" /></button>
          <div class="capa grande" :class="aberto.tipo" :style="aberto.cores ? { '--c1': aberto.cores[0], '--c2': aberto.cores[1], '--c3': aberto.cores[2] } : null"><span class="emoji">{{ aberto.emoji }}</span></div>
          <small class="fraco">{{ nomeTipo[aberto.tipo] }} · por {{ aberto.autor }}</small>
          <h2>{{ aberto.nome }}</h2>
          <p class="fraco">{{ aberto.descricao }}</p>
          <p class="meta">Item de exemplo: a loja ainda não está no ar.</p>
          <div class="acoes">
            <button v-if="aberto.demo || aberto.som" class="botao secundario" @click="ouvir(aberto)"><Icone nome="play" />Ouvir prévia</button>
            <button class="botao primario" @click="obter(aberto)">{{ aberto.preco ? `Comprar por ${formatarPreco(aberto.preco)}` : 'Obter grátis' }}</button>
          </div>
        </div>
      </div>
    </Transition>
    <Transition name="toast"><div v-if="aviso" class="toast" role="status">{{ aviso }}</div></Transition>
  </div>
</template>

<style scoped>
.loja { padding-top: 4.5rem; min-height: 100vh; }
.topo-loja { padding: 4rem 0 3rem; text-align: center; background: radial-gradient(70% 90% at 50% 0%, rgba(var(--acento-rgb), .3), transparent 70%); }
.topo-loja .container { display: grid; justify-items: center; gap: 1rem; }
.selo-previa { padding: .35rem .9rem; border-radius: 99px; background: rgba(var(--acento-2-rgb), .18); color: var(--acento-2); font-weight: 700; font-size: .8rem; letter-spacing: .06em; text-transform: uppercase; }
.topo-loja p { max-width: 38rem; font-size: 1.15rem; }
.busca input { width: min(34rem, 90vw); height: 3.4rem; padding: 0 1.4rem; border-radius: 99px; border: 1px solid var(--borda); background: rgba(255, 255, 255, .07); color: var(--texto); font: inherit; font-size: 1.05rem; }
.busca input:focus { outline: 2px solid var(--acento); }
.titulo-bloco { font-size: 1.6rem; margin-bottom: 1rem; }
.destaques { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin-bottom: 3rem; }
.destaque-card { --c1: var(--acento); --c2: var(--acento-2); display: flex; align-items: center; gap: 1rem; padding: 1.4rem; border: 0; border-radius: 24px; cursor: pointer; text-align: left; color: #fff;
  background: linear-gradient(135deg, color-mix(in srgb, var(--c1) 70%, #000), color-mix(in srgb, var(--c2) 55%, #000)); box-shadow: 0 20px 50px rgba(0, 0, 0, .35); transition: transform .25s; }
.destaque-card:hover { transform: translateY(-4px) rotate(-.5deg); }
.destaque-card .emoji { font-size: 2.8rem; }
.destaque-card .info { display: grid; } .destaque-card small { opacity: .85; } .destaque-card b { font: 800 1.3rem var(--fonte-titulo); }
.barra { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; margin-bottom: 1.25rem; }
.chips { display: flex; flex-wrap: wrap; gap: .4rem; }
.chips button { border: 1px solid var(--borda); background: rgba(255, 255, 255, .04); padding: .55rem 1.1rem; border-radius: 99px; cursor: pointer; font-weight: 600; }
.chips button[aria-selected="true"] { background: var(--acento-botao); color: var(--sobre-acento); border-color: transparent; }
select { height: 2.6rem; padding: 0 1rem; border-radius: 99px; border: 1px solid var(--borda); background: var(--cartao); color: var(--texto); font: inherit; }
.grade { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr)); gap: 1.1rem; }
.card:focus-visible, .destaque-card:focus-visible, .chips button:focus-visible { outline: 3px solid var(--acento-2); outline-offset: 3px; }
.card { border-radius: 24px; overflow: hidden; background: var(--cartao); border: 1px solid var(--borda); cursor: pointer; transition: transform .25s, box-shadow .25s; }
.card:hover { transform: translateY(-5px); box-shadow: 0 24px 50px rgba(0, 0, 0, .35); }
.capa { --c1: var(--acento); --c2: var(--acento-2); --c3: #1a1730; position: relative; height: 9rem; display: grid; place-items: center; background: linear-gradient(135deg, var(--c1), var(--c2)); }
.capa.tema, .capa.pacote { background: linear-gradient(135deg, var(--c3) 0 45%, var(--c1) 45% 72%, var(--c2) 72%); }
.capa.voz { background: radial-gradient(circle at 30% 30%, rgba(var(--acento-rgb), .8), rgba(var(--acento-2-rgb), .6)); }
.capa.som { background: repeating-linear-gradient(90deg, rgba(255,255,255,.12) 0 6px, transparent 6px 14px), linear-gradient(135deg, var(--acento-2), var(--acento)); }
.capa .emoji { font-size: 3.4rem; filter: drop-shadow(0 8px 14px rgba(0, 0, 0, .35)); transition: transform .3s; }
.card:hover .capa .emoji { transform: scale(1.12) rotate(-6deg); }
.paleta { position: absolute; left: .8rem; bottom: .8rem; display: flex; gap: 4px; }
.paleta i { width: 1rem; height: 1rem; border-radius: 50%; border: 2px solid rgba(255, 255, 255, .7); }
.ouvir { position: absolute; right: .8rem; bottom: .8rem; width: 2.6rem; height: 2.6rem; border-radius: 50%; border: 0; display: grid; place-items: center; background: #fff; color: #1b1838; cursor: pointer; box-shadow: 0 6px 16px rgba(0, 0, 0, .3); }
.ouvir.ativo { background: var(--acento-botao); color: var(--sobre-acento); }
.corpo { padding: 1rem 1.1rem 1.1rem; display: grid; gap: .15rem; }
.corpo small { color: var(--acento); font-weight: 700; font-size: .75rem; text-transform: uppercase; letter-spacing: .06em; }
.corpo h3 { font-size: 1.15rem; }
.autor { color: var(--fraco); font-size: .88rem; }
.rodape-card { display: flex; justify-content: space-between; align-items: center; gap: .75rem; margin-top: .6rem; font-size: .85rem; color: var(--fraco); white-space: nowrap; }
.rodape-card b { color: var(--texto); } .rodape-card b.gratis { color: #4ade80; }
.vazio { text-align: center; padding: 3rem; }
.vender { padding: 5rem 0; }
.vender-caixa { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2rem 3rem; align-items: center; padding: clamp(2rem, 5vw, 3.5rem); border-radius: 34px;
  background: linear-gradient(120deg, color-mix(in srgb, var(--acento) 72%, #000), color-mix(in srgb, var(--acento-2) 58%, #000)); color: #fff; }
.planejado { display: inline-block; margin-top: .5rem; padding: .2rem .6rem; border-radius: 99px; background: rgba(0, 0, 0, .2); font-weight: 700; font-size: .75rem; text-transform: uppercase; letter-spacing: .06em; }
.vender-caixa p { font-size: 1.1rem; opacity: .92; margin-top: .75rem; }
.destaque-claro { text-decoration: underline; text-underline-offset: .12em; }
.passos { list-style: none; display: grid; gap: .8rem; }
.passos li { display: flex; gap: .8rem; align-items: center; padding: .8rem 1rem; border-radius: 16px; background: rgba(0, 0, 0, .15); font-weight: 600; }
.passos b { width: 2rem; height: 2rem; border-radius: 50%; display: grid; place-items: center; background: rgba(255, 255, 255, .9); color: #1b1838; flex: none; }
.vender-caixa .botao { justify-self: start; }
.fundo-janela { position: fixed; inset: 0; z-index: 80; display: grid; place-items: center; padding: 1rem; background: rgba(8, 6, 20, .7); backdrop-filter: blur(6px); }
.janela { position: relative; width: min(30rem, 100%); padding: 1.5rem; border-radius: 28px; background: var(--fundo-2); border: 1px solid var(--borda); display: grid; gap: .6rem; box-shadow: 0 40px 120px rgba(0, 0, 0, .55); }
.capa.grande { height: 11rem; border-radius: 20px; margin-bottom: .5rem; }
.fechar { position: absolute; top: 1rem; right: 1rem; z-index: 1; width: 2.4rem; height: 2.4rem; border-radius: 50%; border: 0; background: rgba(0, 0, 0, .35); color: #fff; cursor: pointer; display: grid; place-items: center; }
.meta { font-weight: 600; }
.acoes { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: .5rem; }
.toast { position: fixed; left: 50%; bottom: 2rem; transform: translateX(-50%); z-index: 90; max-width: min(34rem, 92vw); padding: .9rem 1.3rem; border-radius: 16px; background: #fff; color: #1b1838; font-weight: 600; box-shadow: 0 20px 50px rgba(0, 0, 0, .4); }
.grade-move, .grade-enter-active { transition: opacity .35s ease, transform .35s ease; }
.grade-enter-from { opacity: 0; transform: scale(.92); }
.grade-leave-active { display: none; }
.janela-enter-active, .janela-leave-active, .toast-enter-active, .toast-leave-active { transition: opacity .25s, transform .25s; }
.janela-enter-from, .janela-leave-to { opacity: 0; } .toast-enter-from, .toast-leave-to { opacity: 0; transform: translate(-50%, 20px); }
@media (max-width: 880px) { .destaques { grid-template-columns: minmax(0, 1fr); } .vender-caixa { grid-template-columns: minmax(0, 1fr); } }
</style>
