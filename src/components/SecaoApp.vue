<script setup>
// "Veja o Vozuê em ação": o app de verdade num monitor, com abas para cada recurso.
import { ref, computed } from 'vue'
import Monitor from './Monitor.vue'
const ABAS = [
  { id: 'vozes', titulo: 'Troque de voz num clique', texto: 'De robôs a personagens engraçados: troque de voz com um clique e ajuste tom, timbre, rouquidão e muito mais enquanto fala.' },
  { id: 'soundboard', titulo: 'Soundboard com atalhos', texto: 'Seus sons em pastas, com tecla de atalho para cada um e atalhos globais que funcionam até dentro do jogo.' },
  { id: 'temas', titulo: 'Temas para todos os gostos', texto: 'Temas prontos, modo claro e escuro e um criador de temas com prévia para deixar o app com a sua cara.' },
]
const aba = ref('vozes')
const atual = computed(() => ABAS.find((a) => a.id === aba.value))
</script>

<template>
  <section id="em-acao" class="secao em-acao">
    <div class="container">
      <div class="cabecalho-secao centro" v-revelar>
        <span class="sobretitulo">O app de verdade</span>
        <h2>Veja o Vozuê <span class="destaque">em ação.</span></h2>
      </div>
      <div class="abas" role="tablist" aria-label="Recursos do app" v-revelar>
        <button v-for="a in ABAS" :key="a.id" role="tab" :aria-selected="aba === a.id" :aria-controls="'painel-app'" @click="aba = a.id">{{ a.titulo }}</button>
      </div>
      <div class="palco cresce-ao-rolar">
        <div class="brilho" aria-hidden="true"></div>
        <Transition name="troca" mode="out-in">
          <div :key="aba" id="painel-app" class="conteudo" role="tabpanel">
            <Monitor :src="`/app/${aba}.webp`" :alt="atual.titulo" />
            <p class="texto fraco">{{ atual.texto }}</p>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.em-acao { background: var(--fundo-2); overflow: hidden; }
.abas { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; margin-bottom: 2rem; }
.abas button { border: 1px solid var(--borda); background: rgba(255, 255, 255, .04); padding: .7rem 1.2rem; border-radius: 99px; cursor: pointer; font-weight: 600; transition: background .2s, border-color .2s; }
.abas button[aria-selected="true"] { background: var(--acento-botao); color: var(--sobre-acento); border-color: transparent; box-shadow: 0 8px 24px rgba(var(--acento-rgb), .35); }
.palco { position: relative; max-width: 960px; margin: 0 auto; }
.brilho { position: absolute; inset: 10% 5% 20%; background: radial-gradient(closest-side, rgba(var(--acento-rgb), .45), transparent); filter: blur(40px); }
.conteudo { position: relative; display: grid; gap: 1.5rem; justify-items: center; }
.texto { max-width: 38rem; text-align: center; font-size: 1.1rem; }
.troca-enter-active, .troca-leave-active { transition: opacity .3s, transform .3s; }
.troca-enter-from { opacity: 0; transform: translateY(16px) scale(.98); } .troca-leave-to { opacity: 0; transform: translateY(-10px); }
</style>
