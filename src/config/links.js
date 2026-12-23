// Links e dados reais dos executáveis (vindos da pasta builds/ via plugin 'vozue-builds' do vite.config.js).
// Ordem de prioridade do link: "url" definido em produto.js > VITE_DOWNLOAD_BASE + arquivo > /downloads/ (só no npm run dev).
// Se o arquivo não existe em builds/ e não há "url", não há link: o botão aparece desativado.
import builds from 'virtual:vozue-builds'
const BASE = import.meta.env.VITE_DOWNLOAD_BASE || (import.meta.env.DEV ? '/downloads/' : '')
export const infoArquivo = (a) => builds[a.arquivo] || null
// Link de compartilhar do Google Drive (…/file/d/<ID>/view ou …open?id=<ID>) vira link de download direto.
export function linkDireto(url) {
  const m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]{20,})/)
  return m ? `https://drive.google.com/uc?export=download&id=${m[1]}` : url
}
export function linkDe(a) {
  if (a.url) return linkDireto(a.url)
  return infoArquivo(a) && BASE ? BASE.replace(/\/?$/, '/') + encodeURIComponent(a.arquivo) : ''
}
export function tamanhoDe(a) {
  const b = infoArquivo(a)
  if (!b) return a.tamanho || ''
  const mb = b.bytes / 1048576
  return mb >= 1 ? mb.toLocaleString('pt-BR', { maximumFractionDigits: mb >= 100 ? 0 : 1 }) + ' MB' : Math.round(b.bytes / 1024) + ' KB'
}
export const shaDe = (a) => infoArquivo(a)?.sha256 || ''
