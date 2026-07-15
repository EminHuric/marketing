// Global v-reveal directive: fades/slides elements up as they enter the viewport.
// Usage: <div v-reveal>...</div>  or  <div v-reveal="{ delay: 120 }">...</div>
export const revealDirective = {
  mounted(el, binding) {
    el.classList.add('reveal')

    const delay = binding.value?.delay
    if (delay) el.style.transitionDelay = `${delay}ms`

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el)
    el._revealObserver = observer
  },
  unmounted(el) {
    el._revealObserver?.disconnect()
  },
}
