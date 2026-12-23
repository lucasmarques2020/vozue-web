// usarModal: ao abrir, guarda quem tinha o foco, leva o foco para dentro da janela e deixa o resto da página "inert"
// (o Tab fica preso na janela e leitores de tela ignoram o fundo). Ao fechar, devolve o foco para onde estava.
import { watch, nextTick, onBeforeUnmount } from 'vue'
const FUNDO = '.topo, main, .rodape, .loja > :not(.fundo-janela)'
export function usarModal(aberto, alvoFoco) {
  let anterior = null
  const fundo = (on) => document.querySelectorAll(FUNDO).forEach((el) => { if (!el.closest('.fundo-janela')) el.inert = on })
  watch(() => !!aberto.value, async (on) => {
    if (on) {
      anterior = document.activeElement
      await nextTick()
      fundo(true)
      alvoFoco.value?.focus()
    } else {
      fundo(false)
      anterior?.focus?.()
      anterior = null
    }
  })
  onBeforeUnmount(() => fundo(false))
}
