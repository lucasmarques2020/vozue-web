<script setup>
import Logo from './Logo.vue'
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import Icone from './Icone.vue'
import { rotuloDownload, iconeDownload } from '../config/produto.js'
const props = defineProps({ sistema: String, nomeSistema: String, pagina: { type: String, default: 'inicio' } })
const emit = defineEmits(['baixar'])
const rolou = ref(false)
const menu = ref(false)
const onScroll = () => { rolou.value = window.scrollY > 24 }
// no celular, o menu fechado fica "inert": sai da ordem do Tab e dos leitores de tela
const telaPequena = window.matchMedia('(max-width: 1080px)')
const pequeno = ref(telaPequena.matches)
const aoMudarTela = (e) => { pequeno.value = e.matches; if (!e.matches) menu.value = false }
onMounted(() => telaPequena.addEventListener('change', aoMudarTela))
onBeforeUnmount(() => telaPequena.removeEventListener('change', aoMudarTela))
const fecharComEsc = (e) => { if (e.key === 'Escape' && menu.value) menu.value = false }
onMounted(() => window.addEventListener('keydown', fecharComEsc))
onBeforeUnmount(() => window.removeEventListener('keydown', fecharComEsc))
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); onScroll() })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
// ---------- seção ativa no menu ----------
// Um IntersectionObserver marca a seção que cruza a faixa do meio da tela. Ao clicar num link, o item fica ativo na hora
// e a detecção pausa até a rolagem terminar (evita o destaque "pular" pelas seções no caminho).
const ativo = ref('')
let obsSecoes = null, travado = false, destrava = 0
function observarSecoes() {
  obsSecoes?.disconnect()
  if (props.pagina !== 'inicio') { ativo.value = '#/loja'; return }
  ativo.value = ''
  const visiveis = new Map()
  obsSecoes = new IntersectionObserver((itens) => {
    for (const it of itens) visiveis.set(it.target.id, it.isIntersecting)
    if (travado) return
    const id = links.map(([h]) => h.slice(1)).find((i) => visiveis.get(i))
    ativo.value = id ? '#' + id : ''
  }, { rootMargin: '-40% 0px -55% 0px' })
  for (const [h] of links) { const el = h.startsWith('#/') ? null : document.getElementById(h.slice(1)); if (el) obsSecoes.observe(el) }
}
function clicar(h) {
  menu.value = false
  if (h.startsWith('#/')) return
  ativo.value = h; travado = true
  clearTimeout(destrava)
  const soltar = () => { travado = false; window.removeEventListener('scrollend', soltar) }
  window.addEventListener('scrollend', soltar, { once: true })
  destrava = setTimeout(soltar, 1200) // navegadores sem o evento scrollend
}
onMounted(() => nextTick(observarSecoes))
watch(() => props.pagina, () => nextTick(observarSecoes))
onBeforeUnmount(() => obsSecoes?.disconnect())

const links = [['#vozes', 'Vozes'], ['#em-acao', 'O app'], ['#soundboard', 'Soundboard'], ['#personalizar', 'Temas'], ['#download', 'Download'], ['#faq', 'Dúvidas'], ['#/loja', 'Loja', 'prévia']]
</script>

<template>
  <header class="topo" :class="{ rolou }">
    <nav class="container barra">
      <a href="#inicio" class="marca" aria-label="Vozuê, início"><Logo /><span>Vozuê</span></a>
      <div id="menu-principal" class="links" :class="{ aberto: menu }" :inert="pequeno && !menu">
        <a v-for="[h, t, selo] in links" :key="h" :href="h" :class="{ ativo: ativo === h }" :aria-current="ativo === h ? (h.startsWith('#/') ? 'page' : 'location') : null" @click="clicar(h)">{{ t }}<small v-if="selo" class="selo">{{ selo }}</small></a>
      </div>
      <button class="botao primario pequeno" @click="emit('baixar')">
        <Icone :nome="iconeDownload(props.sistema)" /> <span class="txt">{{ rotuloDownload(props.sistema) }}</span><span class="txt-curto">Baixar</span>
      </button>
      <button class="hamburguer" :aria-expanded="menu" aria-controls="menu-principal" :aria-label="menu ? 'Fechar menu' : 'Abrir menu'" @click="menu = !menu"><span></span><span></span><span></span></button>
    </nav>
  </header>
</template>

<style scoped>
.topo { position: fixed; inset: 0 0 auto 0; z-index: 50; transition: background .3s, backdrop-filter .3s, box-shadow .3s; }
/* época: faixa enfeitada embaixo da barra (pisca-pisca no Natal/Ano Novo, listras nas outras) */
:root[data-epoca] .topo::after { content: ""; position: absolute; left: 0; right: 0; bottom: -3px; height: 3px; background: var(--faixa-epoca, none); opacity: .85; pointer-events: none; }
:root[data-epoca="natal"] .topo::after, :root[data-epoca="ano-novo"] .topo::after { height: 8px; bottom: -6px; animation: pisca 2.4s steps(2, jump-none) infinite; }
@keyframes pisca { 50% { opacity: .45 } }
@media (prefers-reduced-motion: reduce) { :root[data-epoca] .topo::after { animation: none; } }
.topo.rolou { background: rgba(15, 12, 31, .72); backdrop-filter: blur(16px) saturate(140%); box-shadow: 0 1px 0 var(--borda); }
.barra { display: flex; align-items: center; gap: 2rem; height: 4.5rem; }
.marca { display: flex; align-items: center; gap: .6rem; min-width: 0; text-decoration: none; font: 800 1.45rem var(--fonte-titulo); }
.marca .logo { width: 34px; height: 34px; border-radius: 10px; transition: transform .4s; }
.marca:hover .logo { transform: rotate(-12deg) scale(1.08); }
.links { display: flex; gap: 1.4rem; margin-left: auto; }
.selo { margin-left: .35rem; padding: .05rem .4rem; border-radius: 99px; background: rgba(255, 255, 255, .12); font-size: .65rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; vertical-align: middle; }
.links a:focus-visible, .marca:focus-visible, .hamburguer:focus-visible { outline: 3px solid var(--acento-2); outline-offset: 4px; border-radius: 6px; }
.links a { text-decoration: none; font-weight: 600; opacity: .85; position: relative; }
.links a::after { content: ''; position: absolute; left: 0; right: 0; bottom: -4px; height: 2px; background: var(--acento); transform: scaleX(0); transition: transform .25s; }
.links a { transition: opacity .2s, color .2s; }
.links a:hover { opacity: 1; } .links a:hover::after { transform: scaleX(1); }
.links a.ativo { opacity: 1; color: #fff; }
.links a.ativo::after { transform: scaleX(1); background: var(--acento); height: 3px; border-radius: 2px; }
.hamburguer { display: none; flex: none; background: none; border: 0; width: 2.75rem; height: 2.75rem; border-radius: 10px; cursor: pointer; flex-direction: column; align-items: center; justify-content: center; gap: 4px; }
@media (hover: hover) { .hamburguer:hover { background: rgba(255, 255, 255, .08); } }
/* ícone fino: 3 traços de 20 px que viram um X quando o menu abre */
.hamburguer span { display: block; width: 20px; height: 2px; background: currentColor; border-radius: 2px; transition: transform .25s, opacity .2s; }
.hamburguer[aria-expanded="true"] span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.hamburguer[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.hamburguer[aria-expanded="true"] span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }
@media (max-width: 1080px) {
  .barra { gap: .75rem; }
  .links { position: fixed; top: 4.5rem; left: 0; right: 0; flex-direction: column; gap: 0; background: #0f0c1f; box-shadow: 0 20px 40px rgba(0, 0, 0, .45);
    transform: translateY(-120%); visibility: hidden; transition: transform .35s, visibility .35s; padding: .5rem 1.25rem 1.25rem; }
  .links.aberto { transform: none; visibility: visible; }
  .links a { padding: .85rem 0 .85rem .9rem; border-bottom: 1px solid var(--borda); }
  .links a::after { left: 0; right: auto; top: .7rem; bottom: .7rem; width: 3px; height: auto; transform: scaleY(0); }
  .links a:hover::after { transform: scaleY(0); }
  .links a.ativo::after { transform: scaleY(1); width: 3px; height: auto; }
  .botao { margin-left: auto; }
  .hamburguer { display: flex; }
}
.txt-curto { display: none; }
@media (max-width: 480px) { .botao .txt { display: none; } .botao .txt-curto { display: inline; } .botao { padding: 0 1rem; min-height: 2.6rem; } }
/* tela muito estreita (ou fonte grande): logo menor e menos espaço, para tudo caber numa linha */
@media (max-width: 400px) { .barra { gap: .5rem; } .marca { font-size: 1.2rem; gap: .45rem; } .marca .logo { width: 30px; height: 30px; } .botao { padding: 0 .8rem; } }
@media (max-width: 340px) { .marca span { display: none; } }
</style>
