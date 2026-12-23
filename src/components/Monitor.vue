<script setup>
// Monitor com o Vozuê de verdade rodando (animações capturadas do próprio app).
import { ref } from 'vue'
import { usarPerto } from '../composables/perto.js'
const caixa = ref(null)
const perto = usarPerto(caixa)
defineProps({ src: String, alt: { type: String, default: 'Vozuê em uso' }, pequeno: Boolean })
</script>

<template>
  <figure class="monitor" :class="{ pequeno }">
    <div class="moldura">
      <div ref="caixa" class="tela"><img v-if="perto" decoding="async" width="1120" height="700" :src="src" :alt="alt" /></div>
      <span class="camera" aria-hidden="true"></span>
    </div>
    <div class="pe" aria-hidden="true"><i></i><b></b></div>
  </figure>
</template>

<style scoped>
.monitor { width: 100%; margin: 0; }
.moldura { position: relative; padding: 2.2% 2.2% 3.4%; border-radius: 22px; background: linear-gradient(160deg, #2a2640, #14111f); box-shadow: 0 40px 90px rgba(0, 0, 0, .5), inset 0 1px 0 rgba(255, 255, 255, .12); }
.tela { position: relative; aspect-ratio: 16 / 10; border-radius: 10px; overflow: hidden; background: #0b0a12; }
.tela img { width: 100%; height: 100%; object-fit: cover; background-size: cover; display: block; }
.tela::after { content: ''; position: absolute; inset: 0; background: linear-gradient(115deg, rgba(255, 255, 255, .1), transparent 35%); pointer-events: none; }
.camera { position: absolute; left: 50%; top: .7%; width: 6px; height: 6px; border-radius: 50%; background: #3a3650; transform: translateX(-50%); }
.pe { display: grid; justify-items: center; }
.pe i { width: 14%; height: 2.6rem; background: linear-gradient(180deg, #24203a, #17142a); clip-path: polygon(18% 0, 82% 0, 100% 100%, 0 100%); }
.pe b { width: 34%; height: .7rem; border-radius: 99px 99px 6px 6px; background: #24203a; box-shadow: 0 14px 24px rgba(0, 0, 0, .35); }
.pequeno .moldura { border-radius: 14px; }
.pequeno .pe i { height: 1.4rem; }
</style>
