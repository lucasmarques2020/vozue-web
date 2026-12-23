<script setup>
// Personalização: prévia do sistema de temas do app. A cor escolhida muda a miniatura e o site (não mexe no app instalado).
import { ref, computed } from 'vue'
import Logo from './Logo.vue'
import FotoPersona from './FotoPersona.vue'
import { tema, PRESETS, restaurarTema, ehPadrao } from '../composables/tema.js'
const nomeTema = computed(() => PRESETS.find((p) => p.id === tema.id)?.nome || 'Cores personalizadas')
const padrao = computed(() => ehPadrao())
const modoPreview = ref('escuro')
function preset(p) { tema.id = p.id; tema.acento = p.acento; tema.acento2 = p.acento2 }
function corLivre(e, campo) { tema.id = 'livre'; tema[campo] = e.target.value }
</script>

<template>
  <section id="personalizar" class="secao personalizar">
    <div class="container grade">
      <div class="controles" v-revelar>
        <span class="sobretitulo">Personalização</span>
        <h2>Do seu jeito, <span class="destaque">em cada detalhe.</span></h2>
        <p class="fraco">O app vem com temas prontos, modo claro e escuro e um criador de temas. Experimente algumas cores aqui: a prévia e este site mudam juntos.</p>
        <div class="presets" role="radiogroup" aria-label="Temas">
          <button v-for="p in PRESETS" :key="p.id" role="radio" :aria-checked="tema.id === p.id" class="preset" @click="preset(p)">
            <span class="amostra" :style="{ background: `linear-gradient(135deg, ${p.acento}, ${p.acento2})` }"></span>{{ p.nome }}
          </button>
        </div>
        <div class="cores">
          <label class="cor"><input type="color" :value="tema.acento" @input="corLivre($event, 'acento')" /><span><b>Cor principal</b><small>botões e destaques</small></span></label>
          <label class="cor"><input type="color" :value="tema.acento2" @input="corLivre($event, 'acento2')" /><span><b>Cor de apoio</b><small>onda da voz e detalhes</small></span></label>
        </div>
        <div class="linha-modo">
          <div class="modo" role="radiogroup" aria-label="Modo da prévia">
            <button role="radio" :aria-checked="modoPreview === 'escuro'" @click="modoPreview = 'escuro'">🌙 Escuro</button>
            <button role="radio" :aria-checked="modoPreview === 'claro'" @click="modoPreview = 'claro'">☀️ Claro</button>
          </div>
          <button class="restaurar" :disabled="padrao && modoPreview === 'escuro'" @click="restaurarTema(); modoPreview = 'escuro'">↺ Restaurar padrão</button>
        </div>
        <p class="aviso-previa">ⓘ Isto é só uma demonstração no site: não altera o Vozuê instalado no seu computador. A escolha fica salva só neste navegador.</p>
      </div>
      <div class="previa-area" v-revelar="150">
        <div class="previa" :class="modoPreview">
          <div class="p-topo"><span class="p-logo"><Logo />Vozuê</span><span class="p-pilula"><i></i>Conectado</span></div>
          <div class="p-corpo">
            <div class="p-lateral"><span class="ativo">Estúdio</span><span>Vozes</span><span>Sons</span><span>Temas</span></div>
            <div class="p-conteudo">
              <div class="p-cartao p-voz"><span class="p-emoji">🤖</span><div><small>VOZ ATIVA</small><b>Robô</b></div><span class="p-alternador"><i></i></span></div>
              <div class="p-cartao p-onda"><i v-for="n in 26" :key="n" :style="{ height: 20 + Math.abs(Math.sin(n * 1.3)) * 70 + '%', animationDelay: n * 0.06 + 's' }"></i></div>
              <div class="p-botoes"><span class="p-botao primario">● Gravar</span><span class="p-botao">Soundboard</span></div>
              <div class="p-medidor"><i></i></div>
            </div>
          </div>
        </div>
        <div class="selo-cor" :key="tema.acento" aria-live="polite"><span :style="{ background: tema.acento }"></span>{{ nomeTema }} · {{ tema.acento.toUpperCase() }}</div>
        <div class="duda" aria-hidden="true"><FotoPersona nome="duda" sizes="(max-width: 880px) 1px, 200px" /></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.personalizar { background: radial-gradient(70% 70% at 80% 40%, rgba(var(--acento-rgb), .18), transparent 70%), var(--fundo-2); transition: background .6s; }
.grade { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 4rem; align-items: center; }
.controles { display: grid; gap: 1.3rem; }
.controles > p { font-size: 1.12rem; }
.presets { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(9.5rem, 100%), 1fr)); gap: .6rem; }
.preset { display: flex; align-items: center; gap: .65rem; padding: .7rem .85rem; border-radius: 16px; border: 2px solid var(--borda); background: rgba(255, 255, 255, .04); cursor: pointer; font-weight: 600; transition: border-color .2s, transform .2s; }
.preset:hover { transform: translateY(-2px); }
.preset[aria-checked="true"] { border-color: var(--acento); background: rgba(var(--acento-rgb), .1); }
.amostra { width: 1.6rem; height: 1.6rem; border-radius: 50%; flex: none; box-shadow: inset 0 0 0 2px rgba(255, 255, 255, .3); }
.cores { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: .6rem; }
.cor { display: flex; align-items: center; gap: .75rem; padding: .7rem .85rem; border-radius: 16px; background: rgba(255, 255, 255, .04); border: 1px solid var(--borda); cursor: pointer; }
.cor input { width: 2.6rem; height: 2.6rem; border: 0; padding: 0; background: none; cursor: pointer; border-radius: 12px; }
.cor input::-webkit-color-swatch-wrapper { padding: 0; } .cor input::-webkit-color-swatch { border: none; border-radius: 12px; }
.cor span { display: grid; line-height: 1.25; } .cor small { color: var(--fraco); font-size: .78rem; }
.linha-modo { display: flex; flex-wrap: wrap; align-items: center; gap: .8rem; }
.restaurar { height: 2.6rem; padding: 0 1rem; border-radius: 99px; border: 1px solid var(--borda); background: none; font-weight: 700; cursor: pointer; }
.restaurar:disabled { opacity: .45; cursor: default; }
.restaurar:not(:disabled):hover { background: rgba(255, 255, 255, .08); }
.aviso-previa { font-size: .86rem; color: var(--fraco); padding: .7rem .9rem; border-radius: 14px; background: rgba(255, 255, 255, .04); border: 1px solid var(--borda); }
.preset:focus-visible, .modo button:focus-visible, .restaurar:focus-visible, .cor:focus-within { outline: 3px solid var(--acento-2); outline-offset: 2px; }
.duda { position: absolute; left: -3.5rem; bottom: -2.5rem; width: 11rem; filter: drop-shadow(0 20px 30px rgba(0, 0, 0, .4)); pointer-events: none; }
.modo { display: inline-flex; gap: .3rem; padding: .3rem; border-radius: 99px; background: rgba(255, 255, 255, .06); justify-self: start; }
.modo button { border: 0; background: none; padding: .5rem 1rem; border-radius: 99px; cursor: pointer; font-weight: 600; }
.modo button[aria-checked="true"] { background: var(--acento-botao); color: var(--sobre-acento); }
.previa-area { position: relative; }
.previa { --pf: #15122b; --pc: #221d44; --pt: #f5f3ff; --pm: #a59fcb; border-radius: 26px; overflow: hidden; background: var(--pf); color: var(--pt);
  box-shadow: 0 40px 100px rgba(0, 0, 0, .5), 0 0 0 1px rgba(255, 255, 255, .08), 0 0 80px rgba(var(--acento-rgb), .25); transition: background .4s, color .4s, box-shadow .6s; }
.previa.claro { --pf: #fbf8f4; --pc: #ffffff; --pt: #1b1838; --pm: #7d7896; }
.p-topo { display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.25rem; border-bottom: 1px solid rgba(127, 127, 160, .2); }
.p-logo { display: flex; align-items: center; gap: .5rem; font: 800 1.15rem var(--fonte-titulo); } .p-logo .logo { width: 26px; }
.p-pilula { display: inline-flex; align-items: center; gap: .4rem; font-size: .8rem; font-weight: 600; padding: .3rem .75rem; border-radius: 99px; background: var(--pc); }
.p-pilula i { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; }
.p-corpo { display: grid; grid-template-columns: 8.5rem minmax(0, 1fr); }
.p-lateral { display: grid; align-content: start; gap: .3rem; padding: 1rem .75rem; border-right: 1px solid rgba(127, 127, 160, .2); font-size: .9rem; color: var(--pm); font-weight: 600; }
.p-lateral span { padding: .55rem .75rem; border-radius: 12px; }
.p-lateral .ativo { background: var(--acento-botao); color: var(--sobre-acento); transition: background .4s; }
.p-conteudo { display: grid; gap: .8rem; padding: 1rem; align-content: start; }
.p-cartao { border-radius: 18px; background: var(--pc); padding: .9rem 1rem; transition: background .4s; }
.p-voz { display: flex; align-items: center; gap: .8rem; }
.p-emoji { font-size: 1.8rem; width: 3rem; height: 3rem; display: grid; place-items: center; border-radius: 14px; background: rgba(var(--acento-rgb), .15); }
.p-voz small { display: block; font-size: .65rem; letter-spacing: .1em; color: var(--pm); font-weight: 700; } .p-voz b { font-size: 1.15rem; }
.p-alternador { margin-left: auto; width: 3rem; height: 1.7rem; border-radius: 99px; background: var(--acento); position: relative; transition: background .4s; }
.p-alternador i { position: absolute; right: .2rem; top: .2rem; width: 1.3rem; height: 1.3rem; border-radius: 50%; background: #fff; }
.p-onda { display: flex; align-items: center; gap: 4px; height: 6.5rem; }
.p-onda i { flex: 1; border-radius: 3px; background: linear-gradient(180deg, var(--acento-2), var(--acento)); animation: sobe 1.2s ease-in-out infinite alternate; transform-origin: center; }
@keyframes sobe { from { transform: scaleY(.35) } to { transform: scaleY(1) } }
.p-botoes { display: flex; gap: .6rem; }
.p-botao { padding: .6rem 1.1rem; border-radius: 99px; background: var(--pc); font-weight: 700; font-size: .9rem; }
.p-botao.primario { background: var(--acento-botao); color: var(--sobre-acento); transition: background .4s; }
.p-medidor { height: .55rem; border-radius: 99px; background: var(--pc); overflow: hidden; }
.p-medidor i { display: block; height: 100%; width: 70%; background: linear-gradient(90deg, var(--acento-2), var(--acento)); animation: medidor 2s ease-in-out infinite alternate; }
@keyframes medidor { from { width: 30% } to { width: 85% } }
.selo-cor { position: absolute; right: -.5rem; bottom: -1.25rem; display: inline-flex; align-items: center; gap: .5rem; padding: .6rem 1rem; border-radius: 99px; background: #fff; color: #1b1838;
  font: 700 .9rem var(--fonte); box-shadow: 0 14px 30px rgba(0, 0, 0, .35); animation: pop .4s cubic-bezier(.3, 1.6, .5, 1); }
.selo-cor span { width: 1rem; height: 1rem; border-radius: 50%; }
@keyframes pop { from { transform: scale(.6); opacity: 0 } }
@media (max-width: 1100px) { .duda { display: none; } }
@media (max-width: 880px) { .grade { grid-template-columns: minmax(0, 1fr); gap: 3rem; } .p-corpo { grid-template-columns: minmax(0, 1fr); } .p-lateral { display: none; } .cores { grid-template-columns: minmax(0, 1fr); } }
</style>
