import { reactive, watch } from 'vue'
import { epoca, dadosEpoca, Epocas } from './epoca.js'

// Cor de destaque escolhida na seção "Personalização": pinta o preview e o site inteiro.
// Em época (Natal, Carnaval…) as cores da época viram o padrão do site; quem escolher outra cor mantém a escolha.
const FIXOS = [
  { id: 'coral', nome: 'Coral Pop', acento: '#ff5a3c', acento2: '#14b8a6' },
  { id: 'midnight', nome: 'Midnight', acento: '#6366f1', acento2: '#22d3ee' },
  { id: 'neon', nome: 'Cyber Neon', acento: '#d946ef', acento2: '#22d3ee' },
  { id: 'arcade', nome: 'Arcade 90s', acento: '#facc15', acento2: '#ef4444' },
  { id: 'tropical', nome: 'Tropical', acento: '#22c55e', acento2: '#f59e0b' },
  { id: 'glass', nome: 'Glass Wave', acento: '#3b82f6', acento2: '#a855f7' },
]
const E = dadosEpoca()
export const PRESETS = E ? [{ id: 'epoca-' + epoca.id, nome: `${E.nome} (época)`, acento: E.cor, acento2: E.apoio, epoca: true }, ...FIXOS] : FIXOS

const salvo = (() => { try { return JSON.parse(localStorage.getItem('vozue-site-tema')) } catch { return null } })()
// uma cor de época salva só vale enquanto a época dura (ex.: escolheu "Natal" ao ver a prévia em julho)
const valido = salvo && !(String(salvo.id).startsWith('epoca-') && salvo.id !== PRESETS[0].id) ? salvo : null
export const tema = reactive(valido || { id: PRESETS[0].id, acento: PRESETS[0].acento, acento2: PRESETS[0].acento2 })

function hexParaRgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
// Contraste WCAG: texto sobre a cor de destaque precisa de 4,5:1 (AA). Cores claras levam texto escuro;
// nas outras, o fundo dos botões escurece só o necessário para o texto branco passar (a cor da marca continua a mesma no resto).
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
const lum = (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2])
const razao = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
const paraHex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
function corDeBotao(hex) {
  const rgb = hexParaRgb(hex)
  if (lum(rgb) > 0.4) return { fundo: hex, texto: '#14121f' }
  let atual = rgb
  for (let i = 0; i < 20 && razao(1, lum(atual)) < 4.5; i++) atual = atual.map((v) => v * 0.95)
  return { fundo: paraHex(atual), texto: '#ffffff' }
}

export function aplicarTema() {
  const raiz = document.documentElement.style
  raiz.setProperty('--acento', tema.acento)
  raiz.setProperty('--acento-2', tema.acento2)
  raiz.setProperty('--acento-rgb', hexParaRgb(tema.acento).join(', '))
  raiz.setProperty('--acento-2-rgb', hexParaRgb(tema.acento2).join(', '))
  const b = corDeBotao(tema.acento)
  raiz.setProperty('--acento-botao', b.fundo)
  raiz.setProperty('--sobre-acento', b.texto)
  // faixa enfeitada embaixo da barra do topo (pisca-pisca no Natal, listras no Carnaval…)
  raiz.setProperty('--faixa-epoca', epoca.id ? Epocas.faixa(epoca.id) : 'none')
}
// volta ao tema padrão do site (Coral Pop) e apaga a escolha salva
export function restaurarTema() { Object.assign(tema, { id: PRESETS[0].id, acento: PRESETS[0].acento, acento2: PRESETS[0].acento2 }); try { localStorage.removeItem('vozue-site-tema') } catch { /* sem armazenamento */ } }
export const ehPadrao = () => tema.id === PRESETS[0].id && tema.acento === PRESETS[0].acento && tema.acento2 === PRESETS[0].acento2
watch(tema, () => { aplicarTema(); try { if (!ehPadrao()) localStorage.setItem('vozue-site-tema', JSON.stringify(tema)) } catch { /* modo privado */ } }, { deep: true })
