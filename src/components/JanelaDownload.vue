<script setup>
// Janela de download: abas por sistema, já abrindo no sistema detectado.
import { ref, watch, computed, onMounted, onBeforeUnmount } from 'vue'
import { usarModal } from '../composables/modal.js'
import Icone from './Icone.vue'
import ListaArquivos from './ListaArquivos.vue'
import { statusDe } from '../config/links.js'
import DetalhesSistema from './DetalhesSistema.vue'
import { SISTEMAS, VERSAO, STATUS } from '../config/produto.js'
const props = defineProps({ aberta: Boolean, sistema: String })
const emit = defineEmits(['fechar'])
const botaoFechar = ref(null)
usarModal(computed(() => props.aberta), botaoFechar)
const aba = ref('windows')
watch(() => props.aberta, (a) => { if (a) aba.value = SISTEMAS[props.sistema] ? props.sistema : 'windows' }, { immediate: true })
const tecla = (e) => { if (e.key === 'Escape' && props.aberta) emit('fechar') }
onMounted(() => window.addEventListener('keydown', tecla))
onBeforeUnmount(() => window.removeEventListener('keydown', tecla))
const ids = Object.keys(SISTEMAS)
function abaTeclado(e) {
  const i = ids.indexOf(aba.value)
  if (e.key === 'ArrowRight') aba.value = ids[(i + 1) % ids.length]
  if (e.key === 'ArrowLeft') aba.value = ids[(i - 1 + ids.length) % ids.length]
}
</script>

<template>
  <Transition name="janela">
    <div v-if="aberta" class="fundo-janela" @click.self="emit('fechar')">
      <div class="janela" role="dialog" aria-modal="true" aria-labelledby="tituloDownload">
        <button ref="botaoFechar" class="fechar" aria-label="Fechar" @click="emit('fechar')"><Icone nome="fechar" /></button>
        <h2 id="tituloDownload">Baixar o Vozuê</h2>
        <p class="fraco">Versão {{ VERSAO }} · já abrimos no seu sistema, mas você pode escolher outro</p>
        <p v-if="sistema === 'ios'" class="aviso-ios">O Vozuê ainda não tem versão para iPhone. Você pode baixar para outro aparelho abaixo.</p>
        <div class="abas" role="tablist" @keydown="abaTeclado">
          <button v-for="(s, id) in SISTEMAS" :key="id" role="tab" :aria-selected="aba === id" :tabindex="aba === id ? 0 : -1" @click="aba = id">
            <Icone :nome="s.icone" />{{ s.nome }}<span v-if="id === sistema" class="seu">seu</span><span v-if="statusDe(s) !== 'pronto'" class="mini-status">{{ STATUS[statusDe(s)].rotulo }}</span>
          </button>
        </div>
        <Transition name="troca" mode="out-in">
          <div :key="aba" class="painel" role="tabpanel">
            <div class="caixa-arquivos"><ListaArquivos :s="SISTEMAS[aba]" /></div>
            <details class="mais-info"><summary>Requisitos e instalação</summary><DetalhesSistema :s="SISTEMAS[aba]" /></details>
          </div>
        </Transition>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fundo-janela { position: fixed; inset: 0; z-index: 80; display: grid; place-items: center; padding: 1rem; background: rgba(8, 6, 20, .7); backdrop-filter: blur(6px); }
.janela { position: relative; width: min(40rem, 100%); max-height: calc(100vh - 2rem); overflow: auto; padding: 2rem; border-radius: 28px; background: var(--fundo-2);
  border: 1px solid var(--borda); box-shadow: 0 40px 120px rgba(0, 0, 0, .55), 0 0 0 1px rgba(var(--acento-rgb), .15); }
.janela h2 { font-size: 2rem; }
.fechar { position: absolute; top: 1rem; right: 1rem; width: 2.5rem; height: 2.5rem; border-radius: 50%; border: 0; background: rgba(255, 255, 255, .08); cursor: pointer; display: grid; place-items: center; }
.fechar:hover { background: rgba(255, 255, 255, .16); }
.aviso-ios { margin-top: .75rem; padding: .75rem 1rem; border-radius: 14px; background: rgba(var(--acento-rgb), .15); }
.abas { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .4rem; margin: 1.5rem 0 1rem; padding: .35rem; border-radius: 18px; background: rgba(255, 255, 255, .05); }
.abas button { position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .1rem .45rem; min-height: 3rem; padding: .3rem; border: 0; border-radius: 14px; background: none; cursor: pointer; font-weight: 600; opacity: .7; transition: background .2s, opacity .2s; }
.abas button:hover { opacity: 1; }
.abas button[aria-selected="true"] { background: var(--acento-botao); color: var(--sobre-acento); opacity: 1; box-shadow: 0 6px 20px rgba(var(--acento-rgb), .35); }
.seu { position: absolute; top: -.45rem; right: .3rem; font-size: .62rem; font-weight: 800; text-transform: uppercase; padding: .05rem .4rem; border-radius: 99px; background: var(--acento-2); color: #04121a; }
.painel { display: grid; gap: .75rem; }
.caixa-arquivos { padding: .5rem; border-radius: 12px; background: #fff; }
.mais-info { padding: .25rem .25rem 0; }
.mais-info summary { cursor: pointer; font-weight: 700; margin-bottom: .8rem; }
.mini-status { flex-basis: 100%; font-size: .62rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; opacity: .75; }
.abas button:focus-visible { outline: 3px solid var(--acento-2); outline-offset: 2px; }
.janela-enter-active, .janela-leave-active { transition: opacity .25s; }
.janela-enter-active .janela, .janela-leave-active .janela { transition: transform .35s cubic-bezier(.3, 1.4, .5, 1); }
.janela-enter-from, .janela-leave-to { opacity: 0; }
.janela-enter-from .janela, .janela-leave-to .janela { transform: translateY(30px) scale(.95); }
.troca-enter-active, .troca-leave-active { transition: opacity .18s, transform .18s; }
.troca-enter-from { opacity: 0; transform: translateX(12px); } .troca-leave-to { opacity: 0; transform: translateX(-12px); }
@media (max-width: 560px) { .abas { grid-template-columns: repeat(2, minmax(0, 1fr)); } .janela { padding: 1.5rem 1.1rem; } }
</style>
