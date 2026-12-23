<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import PortaoZue from './components/PortaoZue.vue'
import EnfeitesEpoca from './components/EnfeitesEpoca.vue'
import BarraTopo from './components/BarraTopo.vue'
import SecaoHero from './components/SecaoHero.vue'
import SecaoVozes from './components/SecaoVozes.vue'
import SecaoApp from './components/SecaoApp.vue'
import SecaoSoundboard from './components/SecaoSoundboard.vue'
import SecaoPersonalizar from './components/SecaoPersonalizar.vue'
import SecaoCenas from './components/SecaoCenas.vue'
import SecaoOnde from './components/SecaoOnde.vue'
import SecaoDownload from './components/SecaoDownload.vue'
import SecaoFaq from './components/SecaoFaq.vue'
import SecaoFinal from './components/SecaoFinal.vue'
import Rodape from './components/Rodape.vue'
import JanelaDownload from './components/JanelaDownload.vue'
import PaginaLoja from './components/PaginaLoja.vue'
import { detectarSistema } from './composables/sistema.js'
import { aplicarTema } from './composables/tema.js'
import { SISTEMAS } from './config/produto.js'

aplicarTema()
// O portão do Zuê (brincadeira, não é segurança) aparece só na primeira visita neste navegador.
const humano = ref((() => { try { return localStorage.getItem('vozue-humano') === '1' } catch { return false } })())
const sistema = detectarSistema()
const nomeSistema = computed(() => SISTEMAS[sistema]?.nome || '')
const downloadAberto = ref(false)
const baixar = () => { downloadAberto.value = true }

// rotas simples por hash: #/loja abre a loja; qualquer outro (#vozes, #download…) é a página principal
const TITULO = document.title
const pagina = ref(location.hash.startsWith('#/loja') ? 'loja' : 'inicio')
async function aoMudarHash() {
  if (location.hash === '#conteudo') return // link "Pular para o conteúdo": não troca de página
  const nova = location.hash.startsWith('#/loja') ? 'loja' : 'inicio'
  const mudou = nova !== pagina.value
  pagina.value = nova
  document.title = nova === 'loja' ? 'Loja (prévia) · Vozuê' : TITULO
  if (!mudou) return
  await nextTick()
  const alvo = nova === 'inicio' && location.hash.length > 1 ? document.querySelector(location.hash) : null
  if (alvo) alvo.scrollIntoView(); else window.scrollTo(0, 0)
  setTimeout(atualizarParalaxe, 50)
}
onMounted(() => { window.addEventListener('hashchange', aoMudarHash); if (pagina.value === 'loja') document.title = 'Loja (prévia) · Vozuê' })
onBeforeUnmount(() => window.removeEventListener('hashchange', aoMudarHash))

// paralaxe: cada camada .paralaxe recebe a distância do seu bloco até o meio da tela (--desloc)
let raf = 0
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
function atualizarParalaxe() {
  raf = 0
  if (semMovimento.matches) return
  const meio = window.innerHeight / 2
  for (const el of document.querySelectorAll('.paralaxe')) {
    const r = el.parentElement.getBoundingClientRect()
    if (r.bottom < -400 || r.top > window.innerHeight + 400) continue // fora da tela: não mexe
    el.style.setProperty('--desloc', ((r.top + r.height / 2) - meio).toFixed(1))
  }
}
const aoRolar = () => { if (!raf) raf = requestAnimationFrame(atualizarParalaxe) }
onMounted(() => { window.addEventListener('scroll', aoRolar, { passive: true }); window.addEventListener('resize', aoRolar); setTimeout(atualizarParalaxe, 50) })
onBeforeUnmount(() => { window.removeEventListener('scroll', aoRolar); window.removeEventListener('resize', aoRolar) })
function entrar() {
  humano.value = true
  try { localStorage.setItem('vozue-humano', '1') } catch { /* modo privado */ }
  window.scrollTo(0, 0); setTimeout(atualizarParalaxe, 50)
}
</script>

<template>
  <EnfeitesEpoca />
  <PortaoZue v-if="!humano" @entrar="entrar" />
  <template v-else>
    <a class="pular" href="#conteudo">Pular para o conteúdo</a>
    <div class="progresso-rolagem" aria-hidden="true"></div>
    <BarraTopo :sistema="sistema" :nome-sistema="nomeSistema" :pagina="pagina" @baixar="baixar" />
    <PaginaLoja v-if="pagina === 'loja'" />
    <main v-else id="conteudo" class="site" tabindex="-1">
      <SecaoHero :sistema="sistema" :nome-sistema="nomeSistema" @baixar="baixar" />
      <SecaoVozes />
      <SecaoApp />
      <SecaoSoundboard />
      <SecaoPersonalizar />
      <SecaoCenas />
      <SecaoOnde />
      <SecaoDownload :sistema="sistema" />
      <SecaoFaq />
      <SecaoFinal :sistema="sistema" :nome-sistema="nomeSistema" @baixar="baixar" />
    </main>
    <Rodape />
    <JanelaDownload :aberta="downloadAberto" :sistema="sistema" @fechar="downloadAberto = false" />
  </template>
</template>

<style>
.site { animation: entraSite .6s cubic-bezier(.2, .7, .2, 1) both; }
@keyframes entraSite { from { opacity: 0 } }
.pular { position: fixed; left: 1rem; top: -4rem; z-index: 100; padding: .7rem 1rem; border-radius: 12px; background: #fff; color: #1b1838; font-weight: 700; text-decoration: none; transition: top .2s; }
.pular:focus { top: 1rem; }
</style>
