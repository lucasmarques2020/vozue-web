<script setup>
import Zue from './Zue.vue'
import Icone from './Icone.vue'
import { rotuloDownload, iconeDownload } from '../config/produto.js'
const props = defineProps({ sistema: String, nomeSistema: String })
const emit = defineEmits(['baixar'])
</script>

<template>
  <section class="secao final">
    <div class="container caixa cresce-ao-rolar">
      <div class="mascote paralaxe" style="--v:-.08"><Zue humor="feliz" /></div>
      <div class="texto">
        <h2>Bora mudar <span class="destaque-claro">sua voz?</span></h2>
        <p>Escolha sua voz, entre na call e surpreenda seus amigos.</p>
        <div class="acoes">
          <button class="botao claro" @click="emit('baixar')"><Icone :nome="iconeDownload(props.sistema)" />{{ rotuloDownload(props.sistema) }}</button>
          <a class="botao secundario" href="#download">Ver todos os sistemas</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.final { background: var(--fundo); }
.caixa { position: relative; display: grid; grid-template-columns: 12rem minmax(0, 1fr); gap: 3rem; align-items: center; padding: clamp(2rem, 5vw, 4rem); border-radius: 36px; overflow: hidden;
  background: linear-gradient(120deg, color-mix(in srgb, var(--acento) 72%, #000), color-mix(in srgb, var(--acento-2) 58%, #000)); color: #fff; box-shadow: 0 30px 80px rgba(var(--acento-rgb), .25); }
.caixa::after { content: ''; position: absolute; inset: 0; background: radial-gradient(60% 80% at 100% 0%, rgba(255, 255, 255, .25), transparent 60%); pointer-events: none; }
.mascote { filter: drop-shadow(0 24px 30px rgba(0, 0, 0, .3)); }
.texto { position: relative; z-index: 1; display: grid; gap: 1rem; }
.texto p { font-size: 1.2rem; opacity: .92; }
.destaque-claro { text-decoration: underline; text-decoration-thickness: .08em; text-underline-offset: .12em; }
.acoes { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: .5rem; }
.acoes .secundario { background: rgba(0, 0, 0, .18); color: inherit; }
@media (max-width: 760px) { .caixa { grid-template-columns: minmax(0, 1fr); text-align: center; justify-items: center; } .mascote { width: 10rem; } .acoes { justify-content: center; } }
</style>
