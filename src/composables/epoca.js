// Época atual do site (Natal, Carnaval…). O calendário e os enfeites ficam em src/epocas/epocas.js,
// que é o MESMO arquivo do app (vozue/ui/epocas.js): mudou lá, copie para cá.
// Para ver uma época fora da data: ?epoca=natal | ano-novo | verao | carnaval | pascoa | ferias | halloween (ou ?epoca=nao).
import { reactive } from 'vue'
import '../epocas/epocas.js'

export const Epocas = globalThis.Epocas
const pedida = new URLSearchParams(location.search).get('epoca')
const forcada = pedida === 'nao' || Epocas.EPOCAS[pedida] ? pedida : null
const hoje = new Date()
const ler = (k) => { try { return localStorage.getItem(k) } catch { return null } }

export const epoca = reactive({
  id: forcada === 'nao' ? null : forcada || Epocas.epocaDe(hoje),
  periodo: forcada ? null : Epocas.periodoDe(hoje),
  enfeites: ler('vozue-site-enfeites') !== 'nao',
})
export const dadosEpoca = () => (epoca.id ? Epocas.EPOCAS[epoca.id] : null)
export const fimEpoca = () => (epoca.periodo ? Epocas.formatarData(epoca.periodo.fim) : '')
export function alternarEnfeites() {
  epoca.enfeites = !epoca.enfeites
  try { if (epoca.enfeites) localStorage.removeItem('vozue-site-enfeites'); else localStorage.setItem('vozue-site-enfeites', 'nao') } catch { /* modo privado */ }
}
if (epoca.id) document.documentElement.dataset.epoca = epoca.id
