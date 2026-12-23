<script setup>
// Requisitos, instalação, avisos e verificação (SHA-256) de um sistema.
import { ref } from 'vue'
import Icone from './Icone.vue'
import { shaDe } from '../config/links.js'
const props = defineProps({ s: Object })
const copiado = ref('')
async function copiar(a) {
  try { await navigator.clipboard.writeText(shaDe(a)); copiado.value = a.arquivo; setTimeout(() => (copiado.value = ''), 1800) } catch { /* sem área de transferência */ }
}
</script>

<template>
  <div class="det">
    <div>
      <h4>Requisitos</h4>
      <ul><li v-for="r in props.s.requisitos" :key="r">{{ r }}</li></ul>
      <p v-for="av in props.s.avisos" :key="av" class="aviso">{{ av }}</p>
    </div>
    <div v-if="props.s.instalar.length">
      <h4>Como instalar</h4>
      <ol><li v-for="p in props.s.instalar" :key="p">{{ p }}</li></ol>
    </div>
    <div v-if="props.s.arquivos.some((a) => shaDe(a))">
      <h4>Verificar o arquivo (SHA-256)</h4>
      <div v-for="a in props.s.arquivos.filter((x) => shaDe(x))" :key="a.arquivo" class="sha">
        <span class="nome">{{ a.arquivo }}</span>
        <code>{{ shaDe(a) }}</code>
        <button @click="copiar(a)" :aria-label="`Copiar SHA-256 de ${a.arquivo}`"><Icone :nome="copiado === a.arquivo ? 'ok' : 'copiar'" />{{ copiado === a.arquivo ? 'Copiado' : 'Copiar' }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.det { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr)); gap: 1.5rem 2rem; font-size: .92rem; color: var(--fraco); }
h4 { margin-bottom: .5rem; font-size: .75rem; letter-spacing: .08em; text-transform: uppercase; color: var(--texto); }
ul, ol { padding-left: 1.15rem; display: grid; gap: .35rem; }
.aviso { margin-top: .75rem; font-size: .86rem; }
.sha { display: grid; gap: .25rem; margin-bottom: .8rem; }
.sha .nome { font-weight: 700; color: var(--texto); font-size: .85rem; overflow-wrap: anywhere; }
.sha code { font-size: .75rem; overflow-wrap: anywhere; line-height: 1.4; }
.sha button { justify-self: start; display: inline-flex; align-items: center; gap: .3rem; padding: .25rem .6rem; border-radius: 6px; border: 1px solid rgba(255, 255, 255, .18); background: none; color: var(--texto); font-size: .8rem; cursor: pointer; }
</style>
