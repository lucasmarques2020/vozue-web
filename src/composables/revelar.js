// v-revelar: o elemento entra com animação quando aparece na tela (com atraso opcional: v-revelar="120").
const obs = typeof IntersectionObserver !== 'undefined'
  ? new IntersectionObserver((itens) => {
      for (const it of itens) if (it.isIntersecting) { it.target.classList.add('visivel'); obs.unobserve(it.target) }
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })
  : null

export const revelar = {
  mounted(el, b) {
    el.classList.add('revelar')
    if (b.value) el.style.transitionDelay = `${b.value}ms`
    if (obs) obs.observe(el); else el.classList.add('visivel')
  },
  unmounted(el) { obs?.unobserve(el) },
}
