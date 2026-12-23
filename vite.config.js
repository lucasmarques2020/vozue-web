import { defineConfig, loadEnv } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import { VERSAO, SISTEMAS, SISTEMAS_COM_ARQUIVO, listaNomes } from './src/config/produto.js'

// SEO que depende do domínio: defina SITE_URL ao publicar (ex.: SITE_URL=https://vozue.com.br npm run build).
// Com SITE_URL: canonical, og:url, imagem OG com endereço completo e sitemap.xml. Sem ele, essas partes ficam de fora.
// Os textos do index.html (meta description, Open Graph, JSON-LD) também vêm de src/config/produto.js.
const SO_JSONLD = { windows: 'Windows 10, Windows 11', linux: 'Linux (x86_64)', android: 'Android 7.0+', macos: 'macOS' }
const DADOS = {
  '%VERSAO%': VERSAO,
  '%SISTEMAS%': listaNomes(SISTEMAS_COM_ARQUIVO),
  '%SO_JSONLD%': Object.entries(SISTEMAS).filter(([, s]) => s.arquivos.length).map(([id]) => SO_JSONLD[id]).join(', '),
}
function seo(siteUrl) {
  const base = (siteUrl || '').replace(/\/+$/, '')
  return {
    name: 'vozue-seo',
    transformIndexHtml(html) {
      for (const [k, v] of Object.entries(DADOS)) html = html.replaceAll(k, v)
      if (!base) return html.replace(/\s*<!--com-url-->[\s\S]*?<!--\/com-url-->/g, '').replaceAll('%SITE_URL%', '')
      return html.replace(/<!--\/?com-url-->/g, '').replaceAll('%SITE_URL%', base)
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', base ? `Sitemap: ${base}/sitemap.xml` : ''].filter(Boolean).join('\n') + '\n'
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (base) {
        const hoje = new Date().toISOString().slice(0, 10)
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source:
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}/</loc><lastmod>${hoje}</lastmod></url>\n</urlset>\n` })
      } else {
        this.warn('SITE_URL não definido: canonical, og:url e sitemap.xml ficaram de fora do build.')
      }
    },
  }
}

// Executáveis reais: lê a pasta builds/ (padrão ../../builds, ou BUILDS_DIR) e expõe em 'virtual:vozue-builds'
// quais arquivos existem, com tamanho e SHA-256 (de SHA256SUMS.txt). No `npm run dev`, serve os arquivos em /downloads/.
// Em produção, os botões usam VITE_DOWNLOAD_BASE + nome do arquivo (ex.: o endereço do GitHub Releases da versão).
// Sem a pasta builds/ (ex.: no Netlify), usa a cópia src/config/builds-info.json, atualizada sempre que o site
// roda ou compila na máquina que tem os executáveis. Assim tamanho e SHA-256 aparecem também no site publicado.
const COPIA = path.resolve(process.cwd(), 'src/config/builds-info.json')
function builds(dir) {
  const ID = 'virtual:vozue-builds', RID = '\0' + ID
  let caminhos = {}
  function varrer() {
    const out = {}; caminhos = {}
    if (!fs.existsSync(dir)) {
      try { return JSON.parse(fs.readFileSync(COPIA, 'utf8')) } catch { return out }
    }
    const somas = {}
    try {
      for (const l of fs.readFileSync(path.join(dir, 'SHA256SUMS.txt'), 'utf8').split('\n')) {
        const m = l.match(/^([0-9a-f]{64})\s+\*?(.+)$/); if (m) somas[path.basename(m[2].trim())] = m[1]
      }
    } catch { /* sem arquivo de somas */ }
    for (const so of fs.readdirSync(dir)) {
      const d = path.join(dir, so); if (!fs.statSync(d).isDirectory()) continue
      for (const f of fs.readdirSync(d)) {
        const c = path.join(d, f), st = fs.statSync(c); if (!st.isFile()) continue
        caminhos[f] = c; out[f] = { bytes: st.size, sha256: somas[f] || '' }
      }
    }
    const json = JSON.stringify(out, null, 2) + '\n'
    try { if (!fs.existsSync(COPIA) || fs.readFileSync(COPIA, 'utf8') !== json) fs.writeFileSync(COPIA, json) } catch { /* só leitura */ }
    return out
  }
  return {
    name: 'vozue-builds',
    resolveId(id) { if (id === ID) return RID },
    load(id) { if (id === RID) return 'export default ' + JSON.stringify(varrer()) },
    configureServer(server) {
      server.middlewares.use('/downloads/', (req, res) => {
        const nome = decodeURIComponent((req.url || '').split('?')[0].replace(/^\//, ''))
        varrer()
        const c = caminhos[nome]
        if (!c || nome.includes('/') || nome.includes('..')) { res.statusCode = 404; return res.end('Arquivo não encontrado') }
        res.setHeader('Content-Type', 'application/octet-stream')
        res.setHeader('Content-Disposition', `attachment; filename="${nome}"`)
        res.setHeader('Content-Length', fs.statSync(c).size)
        fs.createReadStream(c).pipe(res)
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [vue(), seo(env.SITE_URL), builds(path.resolve(process.cwd(), env.BUILDS_DIR || '../../builds'))],
    server: { port: 5180, host: '127.0.0.1' },
  }
})
