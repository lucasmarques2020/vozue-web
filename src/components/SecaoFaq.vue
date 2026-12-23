<script setup>
// Perguntas frequentes, privacidade, suporte e licença. Respostas conferidas no código do app (sem promessas que ele não cumpre).
import { SUPORTE, LICENCA, LATENCIA, listaNomes, SISTEMAS_COM_ARQUIVO } from '../config/produto.js'
const PERGUNTAS = [
  { p: 'O Vozuê é grátis?', r: 'Sim. Baixar e usar é grátis, sem cadastro e sem anúncios.' },
  { p: 'Funciona no Discord, nos jogos e no OBS?', r: 'Sim, no computador. O Vozuê vira um microfone que você escolhe em qualquer app. No Linux esse microfone é criado sozinho; no Windows é preciso instalar uma vez o driver gratuito VB-CABLE, e o app mostra o passo a passo.' },
  { p: 'Minha voz é enviada para a internet?', r: 'Não. O efeito é aplicado no seu próprio aparelho, e o Vozuê não envia sua voz nem suas gravações para nenhum servidor. As gravações ficam salvas só no seu aparelho.' },
  { p: 'O Vozuê usa inteligência artificial?', r: `Não. Todas as vozes são feitas com processamento de áudio clássico (DSP): tom, timbre, ressonâncias, rouquidão e efeitos. Por isso ele é leve e não precisa de placa de vídeo.` },
  { p: 'Qual é o atraso da voz?', r: `De ${LATENCIA.faixa}, ${LATENCIA.onde}. Nos outros sistemas ainda não foi medido.` },
  { p: 'As vozes de paródia imitam pessoas reais?', r: 'São só efeitos de áudio inspirados num jeito de falar: elas não clonam a voz de ninguém. Use com bom senso e não se passe por outra pessoa.' },
  { p: 'Funciona no celular?', r: 'Existe uma versão beta para Android. Por limitação do Android, ela não muda a sua voz dentro de outros apps (como WhatsApp ou Discord): você ouve no fone e grava áudios com efeito para compartilhar. Ainda não há versão para iPhone.' },
  { p: 'Por que o Windows mostra um aviso ao abrir?', r: 'O Vozuê ainda não tem assinatura digital, então o Windows avisa na primeira vez. Clique em "Mais informações" e depois em "Executar assim mesmo".' },
  { p: 'Quais sistemas têm download?', r: `Hoje: ${listaNomes(SISTEMAS_COM_ARQUIVO)}.` + (SISTEMAS_COM_ARQUIVO.includes('macOS') ? '' : ' A versão para macOS está em desenvolvimento.') },
  { p: 'Como abrir o Vozuê no Mac?', r: 'Como o app ainda não é assinado pela Apple, o macOS pede uma confirmação na primeira vez. Na pasta Aplicativos, clique com o botão direito no Vozuê e escolha "Abrir", e depois "Abrir" de novo. No macOS 15 ou mais novo, tente abrir uma vez e depois vá em Ajustes do Sistema > Privacidade e Segurança e clique em "Abrir Mesmo Assim". Se aparecer que o app "está danificado", rode no Terminal: xattr -cr /Applications/Vozue.app' },
]
</script>

<template>
  <section id="faq" class="secao clara faq" aria-labelledby="titulo-faq">
    <div class="container grade">
      <div class="cabecalho-secao">
        <span class="sobretitulo">Dúvidas</span>
        <h2 id="titulo-faq">Perguntas <span class="destaque">frequentes.</span></h2>
        <div class="extras">
          <div>
            <h3>Privacidade do site</h3>
            <p class="fraco">Este site não usa cookies nem coleta dados. Ele só guarda no seu navegador o tema que você escolheu e que você já passou pela tela de entrada do Zuê. As fontes do texto são carregadas do Google Fonts.</p>
          </div>
          <div>
            <h3>Suporte</h3>
            <p class="fraco" v-if="SUPORTE.url || SUPORTE.email">
              Fale com a gente: <a v-if="SUPORTE.url" :href="SUPORTE.url" rel="noopener">{{ SUPORTE.url }}</a>
              <a v-if="SUPORTE.email" :href="`mailto:${SUPORTE.email}`">{{ SUPORTE.email }}</a>
            </p>
            <p class="fraco" v-else>O canal oficial de suporte ainda está sendo criado.</p>
          </div>
          <div>
            <h3>Licença</h3>
            <p class="fraco">{{ LICENCA || 'O Vozuê é gratuito. Os termos de licença ainda estão sendo definidos e vão aparecer aqui.' }}</p>
          </div>
        </div>
      </div>
      <div class="lista">
        <details v-for="(q, i) in PERGUNTAS" :key="q.p" :open="i === 0">
          <summary>{{ q.p }}</summary>
          <p>{{ q.r }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grade { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 3rem; align-items: start; }
.cabecalho-secao { margin-bottom: 0; }
.extras { display: grid; gap: 1.1rem; margin-top: .5rem; }
.extras h3 { font-size: 1.05rem; font-weight: 700; margin-bottom: .2rem; }
.extras p { font-size: .95rem; }
.lista { display: grid; gap: .6rem; }
details { border-radius: 18px; background: #fff; box-shadow: 0 1px 0 #ece4da, 0 10px 30px rgba(27, 24, 56, .05); }
summary { list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1.05rem 1.25rem; font-weight: 700; cursor: pointer; border-radius: 18px; }
summary::-webkit-details-marker { display: none; }
summary::after { content: '+'; flex: none; width: 1.8rem; height: 1.8rem; display: grid; place-items: center; border-radius: 50%; background: rgba(var(--acento-rgb), .12); color: var(--acento); font-size: 1.2rem; transition: transform .2s; }
details[open] summary::after { transform: rotate(45deg); }
summary:focus-visible { outline: 3px solid var(--acento); outline-offset: 2px; }
details p { padding: 0 1.25rem 1.15rem; color: #4a4566; }
@media (max-width: 880px) { .grade { grid-template-columns: minmax(0, 1fr); gap: 2rem; } }
</style>
