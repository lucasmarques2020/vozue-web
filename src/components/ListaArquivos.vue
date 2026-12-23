<script setup>
// Lista de arquivos de um sistema (links reais: veja config/links.js). Usada no menu de cada plataforma e na janela de download.
import Icone from './Icone.vue'
import { STATUS } from '../config/produto.js'
import { linkDe, tamanhoDe, arquivosDe, statusDe } from '../config/links.js'
defineProps({ s: Object })
</script>

<template>
  <div class="lista-arq">
    <p class="cab"><b>{{ s.nome }}</b><span>{{ s.resumo }}</span><em v-if="statusDe(s) !== 'pronto'" :title="STATUS[statusDe(s)].dica">{{ STATUS[statusDe(s)].rotulo }}</em></p>
    <ul v-if="arquivosDe(s).length">
      <li v-for="a in arquivosDe(s)" :key="a.arquivo">
        <a v-if="linkDe(a)" class="arq" :href="linkDe(a)" :download="a.arquivo" rel="noopener">
          <span class="txt"><b>{{ a.nome }}</b><small>{{ a.formato }} · {{ tamanhoDe(a) }} · {{ a.arquitetura }}</small></span>
          <span class="acao"><Icone nome="baixar" />Baixar</span>
        </a>
        <span v-else class="arq off" :title="`${a.arquivo}: o link ainda não foi publicado`">
          <span class="txt"><b>{{ a.nome }}</b><small>{{ a.formato }} · {{ tamanhoDe(a) }} · link em breve</small></span>
        </span>
      </li>
    </ul>
    <p v-else class="vazio">Em desenvolvimento: ainda não há arquivo para baixar.</p>
  </div>
</template>

<style scoped>
.lista-arq { display: grid; gap: .5rem; }
.cab { display: flex; flex-wrap: wrap; align-items: baseline; gap: .2rem .5rem; padding: 0 .25rem; font-size: .82rem; color: #5d5878; }
.cab b { font-size: 1rem; color: #15122a; }
.cab em { font-style: normal; font-weight: 700; font-size: .68rem; text-transform: uppercase; letter-spacing: .05em; padding: .05rem .4rem; border-radius: 4px; background: #fef3c7; color: #92400e; }
ul { list-style: none; display: grid; gap: .25rem; }
.arq { display: flex; align-items: center; gap: .8rem; padding: .65rem .75rem; border-radius: 8px; text-decoration: none; color: #15122a; }
a.arq:hover { background: #f1eef9; }
a.arq:focus-visible { outline: 3px solid var(--acento-botao); outline-offset: 1px; }
.txt { display: grid; flex: 1; min-width: 0; }
.txt b { font-size: .95rem; }
.txt small { font-size: .8rem; color: #5d5878; }
.acao { display: inline-flex; align-items: center; gap: .3rem; flex: none; font-weight: 700; font-size: .88rem; color: var(--acento-botao); }
.off { color: #8a84a6; cursor: not-allowed; }
.off .txt b { color: #6b6585; }
.vazio { padding: .65rem .75rem; font-size: .9rem; color: #5d5878; }
</style>
