<script setup>
// Downloads no formato de página de distribuição (referência: páginas de download de apps populares, como o Discord):
// cabeçalho no padrão do site, uma fileira de botões por plataforma (cada um abre a lista de arquivos) e,
// separado e em largura total, um painel com requisitos, instalação e verificação.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import Icone from './Icone.vue'
import ListaArquivos from './ListaArquivos.vue'
import DetalhesSistema from './DetalhesSistema.vue'
import { SISTEMAS, VERSAO, DATA_VERSAO, NOVIDADES } from '../config/produto.js'
import { linkDe, tamanhoDe, arquivosDe } from '../config/links.js'
const props = defineProps({ sistema: String })
const ids = computed(() => {
  const todos = Object.keys(SISTEMAS)
  return SISTEMAS[props.sistema] ? [props.sistema, ...todos.filter((i) => i !== props.sistema)] : todos
})
const data = new Date(DATA_VERSAO + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
const sugerido = computed(() => {
  const s = SISTEMAS[props.sistema]; const a = s && (arquivosDe(s).find((x) => x.principal) || arquivosDe(s)[0])
  return s && a ? { s, a } : null
})

// menu de cada plataforma: um aberto por vez; fecha com Esc ou clique fora
const aberto = ref('')
const raiz = ref(null)
const alternar = (id) => { aberto.value = aberto.value === id ? '' : id }
const fora = (e) => { if (aberto.value && !raiz.value?.contains(e.target)) aberto.value = '' }
const esc = (e) => { if (e.key === 'Escape' && aberto.value) { document.getElementById(`bt-${aberto.value}`)?.focus(); aberto.value = '' } }
onMounted(() => { document.addEventListener('pointerdown', fora); window.addEventListener('keydown', esc) })
onBeforeUnmount(() => { document.removeEventListener('pointerdown', fora); window.removeEventListener('keydown', esc) })

// painel de requisitos e instalação
const abaDet = ref(SISTEMAS[props.sistema] ? props.sistema : 'windows')
const detAberto = ref(false) // fechado por padrão: abre ao clicar
</script>

<template>
  <section id="download" class="secao download" aria-labelledby="titulo-download">
    <div class="container">
      <div class="cabecalho-secao centro" v-revelar>
        <span class="sobretitulo">Download</span>
        <h2 id="titulo-download">Baixe o <span class="destaque">Vozuê.</span></h2>
        <p class="fraco">No computador, ele vira um microfone para usar no Discord, nos jogos e nas lives. No Android, grava áudios com efeito para mandar para a galera.</p>
      </div>

      <div ref="raiz" class="plataformas">
        <div v-for="id in ids" :key="id" class="plataforma" :class="{ aberta: aberto === id }">
          <button :id="`bt-${id}`" class="bt-so" :class="{ seu: id === sistema }" :aria-expanded="aberto === id" :aria-controls="`menu-${id}`" @click="alternar(id)">
            <Icone :nome="SISTEMAS[id].icone" /><span>{{ SISTEMAS[id].nome }}</span><Icone nome="seta-baixo" class="seta" />
          </button>
          <div v-show="aberto === id" :id="`menu-${id}`" class="menu"><ListaArquivos :s="SISTEMAS[id]" /></div>
        </div>
      </div>

      <p v-if="sugerido" class="sugestao">
        Detectamos {{ sugerido.s.nome }}.
        <a v-if="linkDe(sugerido.a)" :href="linkDe(sugerido.a)" :download="sugerido.a.arquivo">{{ sugerido.a.botao }} ({{ tamanhoDe(sugerido.a) }})</a>
        <span v-else>Recomendado: {{ sugerido.a.nome }} ({{ tamanhoDe(sugerido.a) }}), link em breve.</span>
      </p>
      <p v-else-if="sistema === 'ios'" class="sugestao">Ainda não existe versão para iPhone ou iPad. Você pode baixar para outro aparelho.</p>
      <p v-else-if="SISTEMAS[sistema]" class="sugestao">Detectamos {{ SISTEMAS[sistema].nome }}: a versão para o seu sistema está em desenvolvimento.</p>

      <div class="painel" :class="{ aberto: detAberto }">
        <h3 class="painel-titulo">
          <button class="painel-topo" :aria-expanded="detAberto" aria-controls="painel-requisitos" @click="detAberto = !detAberto">
            <span>Requisitos e instalação</span>
            <span class="versao">Versão {{ VERSAO }} · {{ data }}</span>
            <Icone nome="seta-baixo" class="seta" />
          </button>
        </h3>
        <div v-show="detAberto" id="painel-requisitos" class="painel-corpo">
        <div class="abas" role="tablist" aria-label="Sistema">
          <button v-for="(s, id) in SISTEMAS" :key="id" role="tab" :aria-selected="abaDet === id" :aria-controls="`det-${id}`" @click="abaDet = id">
            <Icone :nome="s.icone" />{{ s.nome }}
          </button>
        </div>
        <div :id="`det-${abaDet}`" role="tabpanel" class="conteudo-det"><DetalhesSistema :s="SISTEMAS[abaDet]" /></div>
        <details class="novidades">
          <summary>Novidades da versão {{ NOVIDADES[0].versao }}</summary>
          <ul><li v-for="n in NOVIDADES[0].itens" :key="n">{{ n }}</li></ul>
        </details>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.download { background: #0c0a1a; border-top: 1px solid rgba(255, 255, 255, .06); }
.plataformas { display: flex; flex-wrap: wrap; justify-content: center; gap: .85rem; position: relative; z-index: 5; }
.plataforma { position: relative; }
.bt-so { display: inline-flex; align-items: center; gap: .6rem; height: 3.4rem; padding: 0 1.15rem 0 1.25rem; border: 0; border-radius: 10px; background: #fff; color: #15122a;
  font: 700 1.02rem var(--fonte); cursor: pointer; transition: background .15s, box-shadow .15s; }
.bt-so:hover { background: #ece9f8; }
.bt-so .icone { width: 1.3rem; height: 1.3rem; }
.bt-so .seta { width: 1.1rem; height: 1.1rem; margin-left: .15rem; transition: transform .2s; }
.aberta .bt-so .seta { transform: rotate(180deg); }
.bt-so.seu { box-shadow: 0 0 0 3px rgba(var(--acento-rgb), .75); }
.bt-so:focus-visible { outline: 3px solid var(--acento-2); outline-offset: 3px; }
.menu { position: absolute; top: calc(100% + .5rem); left: 0; width: 25rem; padding: .6rem; border-radius: 12px; background: #fff; box-shadow: 0 18px 40px rgba(0, 0, 0, .45); }
.plataforma:last-child .menu { left: auto; right: 0; }
.sugestao { margin-top: 1.25rem; text-align: center; color: var(--fraco); font-size: .95rem; }
.sugestao a { font-weight: 700; color: var(--texto); text-underline-offset: 4px; }
.painel { max-width: 60rem; margin: clamp(2.5rem, 5vw, 3.5rem) auto 0; border-radius: 14px; border: 1px solid rgba(255, 255, 255, .09); background: #13102a; transition: border-color .2s; }
.painel.aberto { max-width: none; }
.painel-titulo { font-size: 1.15rem; font-weight: 800; }
.painel-topo { width: 100%; display: flex; align-items: center; gap: .5rem 1rem; padding: 1.1rem clamp(1.1rem, 3vw, 1.75rem); border: 0; border-radius: 14px; background: none; color: var(--texto); font: inherit; text-align: left; cursor: pointer; }
.painel-topo:hover { background: rgba(255, 255, 255, .03); }
.painel-topo .versao { margin-left: auto; font: 400 .88rem var(--fonte); }
.painel-topo .seta { width: 1.3rem; height: 1.3rem; flex: none; transition: transform .2s; }
.aberto .painel-topo .seta { transform: rotate(180deg); }
.painel-corpo { padding: 0 clamp(1.1rem, 3vw, 1.75rem) clamp(1.1rem, 3vw, 1.75rem); }
.versao { font-size: .88rem; color: var(--fraco); }
.abas { display: flex; flex-wrap: wrap; gap: .4rem; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid rgba(255, 255, 255, .08); }
.abas button { display: inline-flex; align-items: center; gap: .45rem; padding: .5rem .9rem; border-radius: 8px; border: 1px solid rgba(255, 255, 255, .12); background: none; color: var(--fraco); font-weight: 600; cursor: pointer; }
.abas button:hover { color: var(--texto); border-color: rgba(255, 255, 255, .25); }
.abas button[aria-selected="true"] { background: #fff; color: #15122a; border-color: #fff; }
.novidades { margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid rgba(255, 255, 255, .08); }
.novidades summary { cursor: pointer; font-weight: 700; }
.novidades ul { margin-top: .7rem; padding-left: 1.2rem; display: grid; gap: .3rem; color: var(--fraco); font-size: .93rem; }
@media (max-width: 640px) {
  .painel-topo { flex-wrap: wrap; }
  .painel-topo .versao { order: 3; margin-left: 0; flex-basis: 100%; }
  .painel-topo .seta { margin-left: auto; }
  .plataformas { flex-direction: column; align-items: stretch; }
  .bt-so { width: 100%; justify-content: flex-start; }
  .bt-so .seta { margin-left: auto; }
  .menu, .plataforma:last-child .menu { position: static; width: auto; margin-top: .5rem; }
}
</style>
