<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useFirestoreCollection } from '../composables/useFirestoreCollection.js'

const { items: stats, loading } = useFirestoreCollection('stats')

const displayed = ref([])
const sectionEl = ref(null)
let started = false
let observer

function parseValue(value) {
  const match = /^([\d.,]+)(.*)$/.exec(value ?? '')
  if (!match) return { number: 0, decimals: 0, suffix: value ?? '' }
  const numStr = match[1].replace(',', '.')
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0
  return { number: parseFloat(numStr), decimals, suffix: match[2] }
}

function animate() {
  if (started || !stats.value.length) return
  started = true

  stats.value.forEach((stat, i) => {
    const { number } = parseValue(stat.value)
    const duration = 1400
    const startTime = performance.now()

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      displayed.value[i] = number * eased
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}

watch(
  stats,
  (val) => {
    displayed.value = val.map(() => 0)
    started = false
  },
  { immediate: true }
)

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) animate()
    },
    { threshold: 0.4 }
  )
  if (sectionEl.value) observer.observe(sectionEl.value)
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section class="stats" ref="sectionEl">
    <div class="container">
      <div v-if="!loading" class="stats__grid">
        <div v-for="(stat, i) in stats" :key="stat.id" class="stat-card glass card-hover" v-reveal="{ delay: i * 90 }">
          <span class="stat-card__icon">{{ stat.icon }}</span>
          <div class="stat-card__value">
            {{ displayed[i] !== undefined ? displayed[i].toFixed(parseValue(stat.value).decimals) : '0' }}<span
              class="gold-text"
              >{{ parseValue(stat.value).suffix }}</span
            >
          </div>
          <p class="stat-card__label">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats {
  position: relative;
  z-index: 1;
  margin-top: -20px;
  padding-bottom: 40px;
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.stat-card {
  padding: 28px 22px;
  border-radius: var(--radius-md);
  text-align: left;
}

.stat-card__icon {
  font-size: 22px;
  display: inline-block;
  margin-bottom: 14px;
}

.stat-card__value {
  font-family: var(--font-heading);
  font-size: clamp(26px, 3vw, 32px);
  font-weight: 700;
  color: var(--text);
}

.stat-card__label {
  margin-top: 6px;
  font-size: 14px;
  color: var(--text-muted);
}

@media (max-width: 860px) {
  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .stats__grid {
    grid-template-columns: 1fr;
  }
}
</style>
