// Áudio do site: vozes de amostra (renderizadas pelo próprio motor do Vozuê) e sons do soundboard
// sintetizados no navegador. Nada é gravado nem enviado: é só para ouvir.
import { ref, reactive } from 'vue'

let ctx = null
let analisador = null
const cache = new Map()

// tocando: id da voz (versão transformada) ou 'som:<id>' — usado para destacar botões em todo o site
export const tocando = ref('')
// player das vozes: uma reprodução por vez, com versão (original/efeito), progresso e estado
export const player = reactive({ id: '', versao: 'efeito', estado: 'parado', pos: 0, dur: 0, erro: '' })
// estado: parado | carregando | tocando | pausado | erro

function contexto() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    analisador = ctx.createAnalyser()
    analisador.fftSize = 1024
    analisador.smoothingTimeConstant = 0.6
    analisador.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}
export const pegarAnalisador = () => (contexto(), analisador)

// arquivos: /audio/<id>.mp3 (renderizado pelo motor do Vozuê) e /audio/original/<id>.mp3 (entrada sem efeito)
const urlDe = (id, versao) => (versao === 'original' ? `/audio/original/${id}.mp3` : `/audio/${id}.mp3`)
function carregar(id, versao = 'efeito') {
  const url = urlDe(id, versao)
  if (!cache.has(url)) {
    const p = fetch(url)
      .then((r) => { if (!r.ok) throw new Error(r.status === 404 ? 'indisponivel' : 'rede'); return r.arrayBuffer() })
      .then((b) => contexto().decodeAudioData(b))
    p.catch(() => cache.delete(url)) // permite tentar de novo
    cache.set(url, p)
  }
  return cache.get(url)
}
// pré-carrega sob demanda (ex.: ao passar o mouse), nunca no carregamento da página
export const preCarregar = (id, versao = 'efeito') => { carregar(id, versao).catch(() => {}) }

let fonte = null, inicioCtx = 0, offset = 0, raf = 0, pedido = 0
function acompanhar() {
  if (player.estado !== 'tocando') return
  player.pos = Math.min(player.dur, offset + (ctx.currentTime - inicioCtx))
  raf = requestAnimationFrame(acompanhar)
}
function soltarFonte() {
  if (fonte) { fonte.onended = null; try { fonte.stop() } catch { /* já parou */ } fonte = null }
  cancelAnimationFrame(raf)
}
async function iniciar(buf, desde) {
  const c = contexto()
  soltarFonte()
  fonte = c.createBufferSource()
  fonte.buffer = buf
  fonte.connect(analisador)
  const esta = fonte
  fonte.onended = () => { if (fonte === esta) { fonte = null; player.estado = 'parado'; player.pos = player.dur; offset = 0; tocando.value = '' } }
  inicioCtx = c.currentTime; offset = desde
  fonte.start(0, desde)
  player.estado = 'tocando'
  tocando.value = player.versao === 'efeito' ? player.id : ''
  acompanhar()
}

// toca uma voz do começo. versao: 'efeito' (padrão) ou 'original'
export async function tocarVoz(id, versao = 'efeito') {
  const meu = ++pedido
  soltarFonte()
  Object.assign(player, { id, versao, estado: 'carregando', pos: 0, erro: '' })
  tocando.value = versao === 'efeito' ? id : ''
  try {
    const buf = await carregar(id, versao)
    if (meu !== pedido) return 0 // outra reprodução foi pedida enquanto carregava
    player.dur = buf.duration
    await iniciar(buf, 0)
    return buf.duration
  } catch (e) {
    if (meu !== pedido) return 0
    Object.assign(player, { estado: 'erro', erro: e.message === 'indisponivel' ? 'indisponivel' : 'falha' })
    tocando.value = ''
    return 0
  }
}
export function pausarVoz() {
  if (player.estado !== 'tocando') return
  offset = Math.min(player.dur, offset + (ctx.currentTime - inicioCtx))
  player.pos = offset
  soltarFonte()
  player.estado = 'pausado'
  tocando.value = ''
}
export async function continuarVoz() {
  if (player.estado !== 'pausado') return tocarVoz(player.id, player.versao)
  const meu = ++pedido
  const buf = await carregar(player.id, player.versao)
  if (meu === pedido) await iniciar(buf, offset)
}
export function pararVoz() {
  pedido++
  soltarFonte()
  offset = 0
  Object.assign(player, { estado: 'parado', pos: 0 })
  tocando.value = ''
}

// ---------- sons do soundboard (sintetizados) ----------
let destinoSom = null
function env(g, t, a, d, pico = 0.5) {
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(pico, t + a)
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d)
}
function osc(tipo, f, t, dur, pico = 0.3, fFim) {
  const c = contexto(), o = c.createOscillator(), g = c.createGain()
  o.type = tipo; o.frequency.setValueAtTime(f, t)
  if (fFim) o.frequency.exponentialRampToValueAtTime(fFim, t + dur)
  env(g, t, 0.01, dur, pico)
  o.connect(g).connect(destinoSom || analisador); o.start(t); o.stop(t + dur + 0.05)
}
function ruido(t, dur, pico = 0.3, filtro = 'highpass', fc = 6000) {
  const c = contexto(), n = c.sampleRate * dur, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0)
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain()
  s.buffer = b; f.type = filtro; f.frequency.value = fc
  env(g, t, 0.005, dur, pico)
  s.connect(f).connect(g).connect(destinoSom || analisador); s.start(t)
}

export const SONS = {
  buzina: (t) => { osc('square', 392, t, 0.35, 0.18); osc('square', 494, t, 0.35, 0.14); osc('square', 392, t + 0.45, 0.5, 0.18); osc('square', 494, t + 0.45, 0.5, 0.14) },
  sirene: (t) => { for (let i = 0; i < 3; i++) { osc('sawtooth', 600, t + i * 0.5, 0.25, 0.12, 1100); osc('sawtooth', 1100, t + i * 0.5 + 0.25, 0.25, 0.12, 600) } },
  badumtss: (t) => { osc('sine', 150, t, 0.18, 0.7, 50); osc('sine', 180, t + 0.22, 0.18, 0.6, 60); ruido(t + 0.5, 0.9, 0.35, 'highpass', 7000) },
  fracasso: (t) => { [392, 370, 349, 330].forEach((f, i) => osc('sawtooth', f, t + i * 0.38, i === 3 ? 0.9 : 0.34, 0.14, i === 3 ? 300 : undefined)) },
  bip: (t) => { osc('sine', 1000, t, 0.6, 0.25) },
  vitoria: (t) => { [523, 659, 784, 1047].forEach((f, i) => osc('triangle', f, t + i * 0.12, i === 3 ? 0.6 : 0.14, 0.3)) },
}
export const DURACAO_SOM = { buzina: 1, sirene: 1.55, badumtss: 1.4, fracasso: 2.1, bip: 0.65, vitoria: 1 }
// saída própria dos sons do soundboard (permite parar todos de uma vez)
let saidaSons = null, timerSom = 0
export const somAtivo = ref('')
export function tocarSom(id) {
  const c = contexto()
  if (!saidaSons) { saidaSons = c.createGain(); saidaSons.connect(analisador) }
  destinoSom = saidaSons
  SONS[id]?.(c.currentTime + 0.02)
  somAtivo.value = id
  tocando.value = 'som:' + id
  clearTimeout(timerSom)
  timerSom = setTimeout(() => { somAtivo.value = ''; if (tocando.value === 'som:' + id) tocando.value = '' }, (DURACAO_SOM[id] || 1) * 1000)
}
export function pararSons() {
  if (!saidaSons) return
  saidaSons.disconnect(); saidaSons = null // corta tudo o que estava tocando
  clearTimeout(timerSom); somAtivo.value = ''
  if (tocando.value.startsWith('som:')) tocando.value = ''
}
