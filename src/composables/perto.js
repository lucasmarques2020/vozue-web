// perto(el): vira true quando o elemento chega perto da tela (margem padrão de 600 px).
// Usado para só baixar imagens e animações pesadas quando a pessoa rola até elas.
import { ref, onMounted, onBeforeUnmount } from 'vue'
export function usarPerto(alvo, margem = '600px') {
  const perto = ref(typeof IntersectionObserver === 'undefined')
  let obs
  onMounted(() => {
    if (perto.value || !alvo.value) return
    obs = new IntersectionObserver(([it]) => { if (it.isIntersecting) { perto.value = true; obs.disconnect() } }, { rootMargin: margem })
    obs.observe(alvo.value)
  })
  onBeforeUnmount(() => obs?.disconnect())
  return perto
}
