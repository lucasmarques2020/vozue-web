<script setup>
import Logo from './Logo.vue'
import { VERSAO } from '../config/produto.js'
import { epoca, dadosEpoca, alternarEnfeites } from '../composables/epoca.js'
const E = dadosEpoca()
const ano = new Date().getFullYear()
</script>

<template>
  <footer class="rodape">
    <div class="container linha">
      <div class="marca"><Logo /><b>Vozuê</b><span class="fraco">Modificador de voz em tempo real</span></div>
      <nav aria-label="Rodapé">
        <a href="#vozes">Vozes</a><a href="#soundboard">Soundboard</a><a href="#personalizar">Temas</a><a href="#download">Download</a><a href="#faq">Dúvidas e privacidade</a><a href="#/loja">Loja (prévia)</a>
      </nav>
    </div>
    <div class="container fraco base">
      <p>© {{ ano }} Vozuê. Todos os direitos reservados.</p>
      <p v-if="E" class="epoca">{{ E.emoji }} Tema de {{ E.nome }} no ar. <button type="button" :aria-pressed="epoca.enfeites" @click="alternarEnfeites">{{ epoca.enfeites ? 'Esconder enfeites' : 'Mostrar enfeites' }}</button></p>
      <p>Versão {{ VERSAO }} · Feito com Rust e muita risada. As pessoas das imagens são personas fictícias criadas para ilustração.</p>
    </div>
  </footer>
</template>

<style scoped>
.rodape { background: var(--fundo); padding: 3rem 0 2rem; border-top: 1px solid var(--borda); }
.linha { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap; }
.marca { display: flex; align-items: center; gap: .6rem; } .marca .logo { width: 30px; } .marca b { font: 800 1.25rem var(--fonte-titulo); }
nav { display: flex; gap: 1.5rem; flex-wrap: wrap; }
nav a { color: var(--fraco); text-decoration: none; background: none; border: 0; cursor: pointer; font-weight: 600; }
nav a:hover { color: var(--texto); }
.base { margin-top: 2rem; font-size: .85rem; display: grid; gap: .3rem; }
.base p:first-child { color: var(--texto); font-weight: 600; }
.epoca button { border: 0; background: none; padding: 0; cursor: pointer; color: var(--texto); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
</style>
