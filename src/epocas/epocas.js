/* Vozuê — temas de época (Natal, Ano Novo, Verão, Carnaval, Páscoa, Férias de julho, Halloween).
 *
 * Este arquivo é IGUAL no app (vozue/ui/epocas.js) e no site (vozue-site/src/epocas/epocas.js).
 * Mudou aqui, copie para o outro. Não depende de nada: funciona como <script> comum e como import do Vite.
 *
 * A época é uma CAMADA por cima do tema que a pessoa escolheu: troca a cor de destaque, as ondas e o brilho
 * do fundo e desenha os enfeites (neve, fogos, confete…). Não substitui o tema salvo: trocou de tema, de modo
 * claro/escuro ou de tamanho, a camada se reaplica por cima do novo. Se a pessoa escolheu a própria cor de destaque,
 * a cor dela vence e só os enfeites aparecem.
 *
 * Calendário (datas locais, todo ano):
 *   Natal ........... 1/12 a 29/12
 *   Ano Novo ........ 30/12 a 5/1
 *   Verão ........... 6/1 até a véspera do Carnaval, e de novo depois do Carnaval até a véspera da Páscoa
 *   Carnaval ........ sexta antes do Carnaval (Páscoa − 51) até a Quarta-feira de Cinzas (Páscoa − 46)
 *   Páscoa .......... Domingo de Ramos (Páscoa − 7) até a segunda depois da Páscoa (Páscoa + 1)
 *   Férias de julho . 1/7 a 31/7
 *   Halloween ....... 24/10 a 31/10
 *   Nos outros dias não há época: fica só o tema normal.
 */
(function (raiz) {
  'use strict';

  // ---------------------------------------------------------------- calendário
  /** Domingo de Páscoa (calendário gregoriano, algoritmo de Meeus/Jones/Butcher). Data local. */
  function pascoa(ano) {
    const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(ano, mes - 1, dia);
  }
  const somarDias = (data, n) => new Date(data.getFullYear(), data.getMonth(), data.getDate() + n);
  const soDia = (data) => new Date(data.getFullYear(), data.getMonth(), data.getDate());

  /** Época de uma data: { id, inicio, fim } (fim = último dia, inclusive) ou null. */
  function periodoDe(data) {
    const hoje = soDia(data || new Date()), ano = hoje.getFullYear();
    const md = (hoje.getMonth() + 1) * 100 + hoje.getDate();
    const d = (mes, dia, a = ano) => new Date(a, mes - 1, dia);
    if (md >= 1201 && md <= 1229) return { id: 'natal', inicio: d(12, 1), fim: d(12, 29) };
    if (md >= 1230) return { id: 'ano-novo', inicio: d(12, 30), fim: d(1, 5, ano + 1) };
    if (md <= 105) return { id: 'ano-novo', inicio: d(12, 30, ano - 1), fim: d(1, 5) };
    if (md >= 1024 && md <= 1031) return { id: 'halloween', inicio: d(10, 24), fim: d(10, 31) };
    if (md >= 701 && md <= 731) return { id: 'ferias', inicio: d(7, 1), fim: d(7, 31) };
    const p = pascoa(ano);
    const carnaval = [somarDias(p, -51), somarDias(p, -46)], semanaSanta = [somarDias(p, -7), somarDias(p, 1)];
    if (hoje >= carnaval[0] && hoje <= carnaval[1]) return { id: 'carnaval', inicio: carnaval[0], fim: carnaval[1] };
    if (hoje >= semanaSanta[0] && hoje <= semanaSanta[1]) return { id: 'pascoa', inicio: semanaSanta[0], fim: semanaSanta[1] };
    if (hoje >= d(1, 6) && hoje < carnaval[0]) return { id: 'verao', inicio: d(1, 6), fim: somarDias(carnaval[0], -1) };
    if (hoje > carnaval[1] && hoje < semanaSanta[0]) return { id: 'verao', inicio: somarDias(carnaval[1], 1), fim: somarDias(semanaSanta[0], -1) };
    return null;
  }
  const epocaDe = (data) => (periodoDe(data) || {}).id || null;

  // ---------------------------------------------------------------- as épocas
  // cor = destaque (botões), apoio = segunda cor (ondas, detalhes), enfeite = o que cai/voa na tela.
  // As cores são ajustadas na hora para o tema claro ou escuro (ver corLegivel).
  const EPOCAS = {
    natal: { nome: 'Natal', emoji: '🎄', saudacao: 'Feliz Natal!', cor: '#e11d48', apoio: '#22c55e', brilho: '#e11d48', enfeite: 'neve', extras: ['#facc15'] },
    'ano-novo': { nome: 'Ano Novo', emoji: '🎆', saudacao: 'Feliz Ano Novo!', cor: '#eab308', apoio: '#38bdf8', brilho: '#eab308', enfeite: 'fogos', extras: ['#fde68a', '#f472b6', '#ffffff'] },
    verao: { nome: 'Verão', emoji: '☀️', saudacao: 'Bom verão!', cor: '#f97316', apoio: '#06b6d4', brilho: '#fbbf24', enfeite: 'bolhas', extras: ['#fde047'] },
    carnaval: { nome: 'Carnaval', emoji: '🎭', saudacao: 'Bom Carnaval!', cor: '#d946ef', apoio: '#facc15', brilho: '#d946ef', enfeite: 'confete', extras: ['#22d3ee', '#22c55e', '#f97316', '#ef4444', '#3b82f6'] },
    pascoa: { nome: 'Páscoa', emoji: '🐣', saudacao: 'Feliz Páscoa!', cor: '#a855f7', apoio: '#f59e0b', brilho: '#c084fc', enfeite: 'ovos', extras: ['#f9a8d4', '#86efac', '#93c5fd', '#fde68a'] },
    ferias: { nome: 'Férias de julho', emoji: '🪁', saudacao: 'Boas férias!', cor: '#0ea5e9', apoio: '#f43f5e', brilho: '#38bdf8', enfeite: 'pipas', extras: ['#facc15', '#22c55e', '#a855f7'] },
    halloween: { nome: 'Halloween', emoji: '🎃', saudacao: 'Feliz Halloween!', cor: '#f97316', apoio: '#a855f7', brilho: '#7c3aed', enfeite: 'morcegos', extras: ['#fb923c'] },
  };
  const IDS = Object.keys(EPOCAS);

  // ---------------------------------------------------------------- cores
  const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const hex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const luz = (h) => { const c = rgb(h); return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); };
  const contraste = (a, b) => { const x = luz(a), y = luz(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const misturar = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
  /** Clareia (fundo escuro) ou escurece (fundo claro) a cor até ter `minimo`:1 de contraste com o fundo. */
  function corLegivel(cor, fundo, minimo = 3) {
    if (!/^#[0-9a-f]{6}$/i.test(fundo)) return cor;
    const alvo = luz(fundo) < 0.4 ? '#ffffff' : '#000000';
    let c = cor;
    for (let i = 1; i <= 20 && contraste(c, fundo) < minimo; i++) c = misturar(cor, alvo, i * 0.05);
    return c;
  }
  const rgba = (h, a) => { const c = rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };

  // ---------------------------------------------------------------- enfeites (canvas)
  const aleat = (a, b) => a + Math.random() * (b - a);
  const escolher = (lista) => lista[Math.floor(Math.random() * lista.length)];

  // Cada enfeite: quantos (fator sobre a quantidade base), novo(w,h,inicio) cria uma partícula,
  // passo(p,dt,w,h) move (devolve false para recriar) e desenho(ctx,p,cfg).
  const ENFEITES = {
    neve: {
      fator: 1.4,
      novo: (w, h, inicio, cfg) => ({ x: aleat(0, w), y: inicio ? aleat(0, h) : aleat(-20, -4), r: aleat(1.5, 4.2), v: aleat(18, 50), fase: aleat(0, 6.3), a: aleat(0.55, 1), cor: cfg.claro ? '#7c9cc8' : '#ffffff' }),
      passo: (p, dt, w, h, t) => { p.y += p.v * (0.6 + p.r / 6) * dt; p.x += Math.sin(t * 0.9 + p.fase) * 14 * dt; return p.y < h + 8; },
      desenho: (c, p) => {
        c.globalAlpha = p.a * 0.18; c.fillStyle = p.cor; c.beginPath(); c.arc(p.x, p.y, p.r * 1.8, 0, 6.283); c.fill(); // halo
        c.globalAlpha = p.a; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fill();
      },
    },
    confete: {
      fator: 0.9,
      novo: (w, h, inicio, cfg) => ({ x: aleat(0, w), y: inicio ? aleat(0, h) : aleat(-20, -6), l: aleat(4, 7), a: aleat(7, 11), v: aleat(38, 85), giro: aleat(0, 6.3), vg: aleat(-3, 3), vira: aleat(2, 6), cor: escolher(cfg.paleta) }),
      passo: (p, dt, w, h, t) => { p.y += p.v * dt; p.x += Math.sin(t * 1.4 + p.giro) * 18 * dt; p.giro += p.vg * dt; return p.y < h + 12; },
      desenho: (c, p, cfg, t) => { c.globalAlpha = 0.9; c.save(); c.translate(p.x, p.y); c.rotate(p.giro); c.scale(1, Math.cos(t * p.vira + p.giro)); c.fillStyle = p.cor; c.fillRect(-p.l / 2, -p.a / 2, p.l, p.a); c.restore(); },
    },
    bolhas: {
      fator: 0.7,
      novo: (w, h, inicio, cfg) => ({ x: aleat(0, w), y: inicio ? aleat(0, h) : h + aleat(6, 30), r: aleat(4, 11), v: aleat(10, 26), fase: aleat(0, 6.3), cor: escolher(cfg.paleta) }),
      passo: (p, dt, w, h, t) => { p.y -= p.v * dt; p.x += Math.sin(t * 0.7 + p.fase) * 8 * dt; return p.y > -20; },
      desenho: (c, p) => { c.globalAlpha = 0.7; c.strokeStyle = p.cor; c.lineWidth = 1.6; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.stroke(); c.globalAlpha = 0.35; c.fillStyle = p.cor; c.beginPath(); c.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.25, 0, 6.283); c.fill(); },
    },
    ovos: {
      fator: 0.45,
      novo: (w, h, inicio, cfg) => ({ x: aleat(0, w), y: inicio ? aleat(0, h) : aleat(-30, -12), r: aleat(7, 11), v: aleat(14, 32), giro: aleat(-0.5, 0.5), fase: aleat(0, 6.3), cor: escolher(cfg.paleta), faixa: escolher(cfg.paleta) }),
      passo: (p, dt, w, h, t) => { p.y += p.v * dt; p.x += Math.sin(t * 0.8 + p.fase) * 10 * dt; return p.y < h + 20; },
      desenho: (c, p, cfg, t) => {
        c.globalAlpha = 0.85; c.save(); c.translate(p.x, p.y); c.rotate(p.giro + Math.sin(t + p.fase) * 0.25);
        c.beginPath(); c.ellipse(0, 0, p.r * 0.78, p.r, 0, 0, 6.283); c.fillStyle = p.cor; c.fill();
        c.clip(); c.strokeStyle = p.faixa; c.lineWidth = 2; c.beginPath();
        for (let i = -4; i <= 4; i++) c.lineTo(i * p.r * 0.22, (i % 2 ? -2 : 2));
        c.stroke(); c.restore();
      },
    },
    pipas: {
      fator: 0.12, minimo: 3, maximo: 6,
      novo: (w, h, inicio, cfg) => ({ x: inicio ? aleat(0, w) : aleat(-80, -40), y: aleat(h * 0.06, h * 0.55), v: aleat(14, 30), fase: aleat(0, 6.3), t: aleat(13, 19), cor: escolher(cfg.paleta), cor2: escolher(cfg.paleta) }),
      passo: (p, dt, w) => { p.x += p.v * dt; return p.x < w + 90; },
      desenho: (c, p, cfg, t) => {
        const y = p.y + Math.sin(t * 0.8 + p.fase) * 10, a = Math.sin(t * 1.1 + p.fase) * 0.18, s = p.t;
        c.globalAlpha = 0.85; c.save(); c.translate(p.x, y); c.rotate(a);
        c.beginPath(); c.moveTo(0, -s); c.lineTo(s * 0.72, 0); c.lineTo(0, s * 1.25); c.lineTo(-s * 0.72, 0); c.closePath(); c.fillStyle = p.cor; c.fill();
        c.beginPath(); c.moveTo(0, -s); c.lineTo(0, s * 1.25); c.lineTo(0, 0); c.lineTo(-s * 0.72, 0); c.lineTo(0, -s); c.closePath(); c.fillStyle = p.cor2; c.globalAlpha = 0.5; c.fill();
        c.globalAlpha = 0.7; c.strokeStyle = cfg.claro ? '#334155' : '#e2e8f0'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, s * 1.25);
        for (let i = 1; i <= 6; i++) c.lineTo(-i * 7, s * 1.25 + i * 6 + Math.sin(t * 3 + i + p.fase) * 4);
        c.stroke(); c.restore();
      },
    },
    morcegos: {
      fator: 0.16, minimo: 4, maximo: 9,
      novo: (w, h, inicio, cfg) => { const dir = Math.random() < 0.5 ? 1 : -1; return { dir, x: inicio ? aleat(0, w) : (dir > 0 ? -40 : w + 40), y: aleat(h * 0.05, h * 0.7), v: aleat(40, 80), fase: aleat(0, 6.3), s: aleat(7, 12), cor: cfg.claro ? '#3b2a55' : '#c4b5fd' }; },
      passo: (p, dt, w) => { p.x += p.v * p.dir * dt; return p.dir > 0 ? p.x < w + 50 : p.x > -50; },
      desenho: (c, p, cfg, t) => {
        const y = p.y + Math.sin(t * 2 + p.fase) * 8, bate = Math.sin(t * 14 + p.fase), s = p.s;
        c.globalAlpha = 0.8; c.fillStyle = p.cor; c.save(); c.translate(p.x, y); c.scale(p.dir, 1);
        c.beginPath(); c.moveTo(0, 0);
        c.quadraticCurveTo(-s * 0.9, -s * (0.2 + bate * 0.6), -s * 1.9, -s * bate * 0.5);
        c.quadraticCurveTo(-s * 1.2, s * 0.1, -s * 0.9, s * 0.35); c.quadraticCurveTo(-s * 0.5, s * 0.15, 0, s * 0.35);
        c.quadraticCurveTo(s * 0.5, s * 0.15, s * 0.9, s * 0.35); c.quadraticCurveTo(s * 1.2, s * 0.1, s * 1.9, -s * bate * 0.5);
        c.quadraticCurveTo(s * 0.9, -s * (0.2 + bate * 0.6), 0, 0); c.fill();
        c.beginPath(); c.arc(0, s * 0.05, s * 0.32, 0, 6.283); c.fill(); c.restore();
      },
    },
    fogos: {
      // fogos são explosões: a lista guarda faíscas, e de tempos em tempos nasce uma explosão nova
      fator: 0, explosao: true,
      faisca: (x, y, cor) => { const ang = aleat(0, 6.283), vel = aleat(60, 160); return { x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, vida: aleat(1.1, 1.8), idade: 0, cor }; },
      passo: (p, dt) => { p.idade += dt; p.vy += 38 * dt; p.vx *= 1 - 0.9 * dt; p.vy *= 1 - 0.6 * dt; p.x += p.vx * dt; p.y += p.vy * dt; return p.idade < p.vida; },
      desenho: (c, p) => {
        const a = Math.max(0, 1 - p.idade / p.vida); c.fillStyle = p.cor;
        c.globalAlpha = a * 0.3; c.beginPath(); c.arc(p.x, p.y, 5, 0, 6.283); c.fill(); // brilho
        c.globalAlpha = a; c.beginPath(); c.arc(p.x, p.y, 2.4, 0, 6.283); c.fill();
      },
    },
  };

  /**
   * Liga os enfeites de uma época num <canvas> fixo, transparente e que não recebe cliques.
   * opcoes: { max (quantidade máxima), densidade (px² por partícula), opacidade, zIndex, parado (sem animação) }.
   * Devolve { definir(id, { claro, paleta, parado }), destruir() }.
   */
  function criarEnfeites(opcoes = {}) {
    const op = Object.assign({ max: 50, densidade: 24000, opacidade: 0.85, zIndex: 50 }, opcoes);
    const tela = document.createElement('canvas');
    tela.setAttribute('aria-hidden', 'true');
    tela.className = 'enfeites-epoca';
    Object.assign(tela.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: String(op.zIndex), opacity: String(op.opacidade) });
    const ctx = tela.getContext('2d');
    let tipo = null, cfg = {}, parts = [], w = 0, h = 0, raf = 0, antes = 0, t = 0, proximaExplosao = 0;

    function medir() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      tela.width = Math.round(w * dpr); tela.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function quantos() {
      const e = ENFEITES[tipo];
      let n = Math.round((w * h) / op.densidade * e.fator);
      n = Math.min(n, Math.round(op.max * Math.max(e.fator, 0.1) * 1.2));
      if (e.minimo) n = Math.max(n, e.minimo);
      if (e.maximo) n = Math.min(n, e.maximo);
      return Math.min(n, op.max);
    }
    function explodir() {
      const x = aleat(w * 0.1, w * 0.9), y = aleat(h * 0.1, h * 0.45), cor = escolher(cfg.paleta);
      const n = w < 600 ? 28 : 42;
      for (let i = 0; i < n; i++) parts.push(ENFEITES.fogos.faisca(x, y, Math.random() < 0.25 ? escolher(cfg.paleta) : cor));
    }
    function popular() {
      parts = [];
      if (!tipo) return;
      const e = ENFEITES[tipo];
      if (e.explosao) { for (let i = 0; i < (cfg.parado ? 3 : 1); i++) explodir(); if (cfg.parado) parts.forEach((p) => { const k = aleat(0.25, 0.6); p.x += p.vx * k; p.y += p.vy * k; p.idade = p.vida * 0.3; }); return; }
      for (let i = 0, n = quantos(); i < n; i++) parts.push(e.novo(w, h, true, cfg));
    }
    function desenhar() {
      ctx.clearRect(0, 0, w, h);
      const e = ENFEITES[tipo];
      for (const p of parts) e.desenho(ctx, p, cfg, t);
      ctx.globalAlpha = 1;
    }
    function quadro(agora) {
      raf = requestAnimationFrame(quadro);
      if (agora - antes < 32) return; // ~30 quadros por segundo bastam e poupam a CPU (o áudio vem primeiro)
      const dt = Math.min((agora - antes) / 1000, 0.1); antes = agora; t += dt;
      const e = ENFEITES[tipo];
      if (e.explosao) {
        proximaExplosao -= dt;
        if (proximaExplosao <= 0) { explodir(); proximaExplosao = aleat(0.6, 1.5); }
        parts = parts.filter((p) => e.passo(p, dt, w, h, t));
      } else {
        for (let i = 0; i < parts.length; i++) if (!e.passo(parts[i], dt, w, h, t)) parts[i] = e.novo(w, h, false, cfg);
      }
      desenhar();
    }
    function parar() { cancelAnimationFrame(raf); raf = 0; }
    function comecar() {
      parar();
      if (!tipo) { ctx.clearRect(0, 0, w, h); return; }
      if (cfg.parado) { desenhar(); return; }
      if (document.hidden) return;
      antes = performance.now(); raf = requestAnimationFrame(quadro);
    }
    const aoRedimensionar = () => { medir(); popular(); comecar(); };
    const aoVisibilidade = () => { if (document.hidden) parar(); else comecar(); };
    window.addEventListener('resize', aoRedimensionar);
    document.addEventListener('visibilitychange', aoVisibilidade);
    document.body.appendChild(tela);
    medir();

    return {
      tela,
      definir(id, novo = {}) {
        const epoca = EPOCAS[id];
        tipo = epoca ? epoca.enfeite : null;
        cfg = { claro: !!novo.claro, parado: !!novo.parado, paleta: novo.paleta || (epoca ? [epoca.cor, epoca.apoio].concat(epoca.extras || []) : []) };
        tela.style.display = tipo ? '' : 'none';
        popular(); comecar();
      },
      destruir() { parar(); window.removeEventListener('resize', aoRedimensionar); document.removeEventListener('visibilitychange', aoVisibilidade); tela.remove(); },
    };
  }

  /** Faixa fina de enfeite (CSS background) para a borda do topo: pisca-pisca no Natal/Ano Novo, listras coloridas nas outras. */
  function faixa(id) {
    const E = EPOCAS[id]; if (!E) return 'none';
    const cores = [E.cor, E.apoio].concat(E.extras || []).slice(0, 4), passo = 22;
    if (E.enfeite === 'neve' || E.enfeite === 'fogos') {
      return cores.map((c, i) => `radial-gradient(circle at ${passo * i + passo / 2}px 50%, ${c} 2.6px, ${rgba(c, 0.35)} 3.6px, transparent 5px) 0 0 / ${passo * cores.length}px 100% repeat-x`).join(', ');
    }
    return `repeating-linear-gradient(90deg, ${cores.map((c, i) => `${c} ${i * passo}px ${(i + 1) * passo}px`).join(', ')})`;
  }

  const formatarData = (d) => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');

  raiz.Epocas = { EPOCAS, IDS, pascoa, periodoDe, epocaDe, corLegivel, contraste, misturar, rgba, criarEnfeites, faixa, formatarData };
})(typeof globalThis !== 'undefined' ? globalThis : window);
