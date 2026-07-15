<script setup>
import { useFirestoreCollection } from '../composables/useFirestoreCollection.js'

const { items: platforms, loading } = useFirestoreCollection('platforms')
</script>

<template>
  <section id="platforme" class="section platforms">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="eyebrow">Naša mreža</span>
        <h2>Naše <span class="gold-text">platforme</span></h2>
        <p>Oglašavamo vaš biznis kroz mrežu provjerenih platformi sa stvarnom publikom.</p>
      </div>

      <p v-if="loading" class="platforms__loading">Učitavanje platformi...</p>

      <div v-else class="platforms__grid">
        <article
          v-for="(platform, i) in platforms"
          :key="platform.id"
          class="platform-card glass card-hover"
          v-reveal="{ delay: (i % 3) * 90 }"
        >
          <div class="platform-card__head">
            <span class="platform-card__logo" :style="{ '--accent': platform.color }">
              <svg v-if="platform.icon === 'instagram'" viewBox="0 0 24 24" width="22" height="22" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.8" />
                <circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8" />
                <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
              </svg>
              <svg v-else-if="platform.icon === 'facebook'" viewBox="0 0 24 24" width="22" height="22" fill="none">
                <path
                  d="M14 9h2.5V6H14c-1.9 0-3.5 1.6-3.5 3.5V11H8v3h2.5v6h3v-6h2.4l.6-3h-3V9.5c0-.3.2-.5.5-.5z"
                  fill="currentColor"
                />
              </svg>
              <svg v-else-if="platform.icon === 'tiktok'" viewBox="0 0 24 24" width="22" height="22" fill="none">
                <path
                  d="M14 4c.4 2.2 1.9 3.7 4 4v3c-1.5 0-2.9-.4-4-1.2v5.8a5 5 0 1 1-5-5c.3 0 .7 0 1 .1v3.1a2 2 0 1 0 1.5 1.9V4h2.5z"
                  fill="currentColor"
                />
              </svg>
              <svg v-else-if="platform.icon === 'youtube'" viewBox="0 0 24 24" width="22" height="22" fill="none">
                <rect x="3" y="6" width="18" height="12" rx="4" stroke="currentColor" stroke-width="1.8" />
                <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5z" fill="currentColor" />
              </svg>
              <svg v-else-if="platform.icon === 'blog'" viewBox="0 0 24 24" width="22" height="22" fill="none">
                <path d="M5 4h11l3 3v13H5V4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
                <path d="M8.5 11h7M8.5 14.5h7M8.5 8h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
              <svg v-else viewBox="0 0 24 24" width="22" height="22" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" />
                <path d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9s1.3-6.5 3.8-9z" stroke="currentColor" stroke-width="1.6" />
              </svg>
            </span>
            <div class="platform-card__metric">
              <b>{{ platform.views }}</b>
              <small>{{ platform.metricLabel }}</small>
            </div>
          </div>

          <h3 class="platform-card__name">{{ platform.name }}</h3>
          <p class="platform-card__desc">{{ platform.description }}</p>

          <div class="platform-card__foot">
            <span class="platform-card__stat">
              <b>{{ platform.followers }}</b> Pratilaca
            </span>
            <span class="platform-card__stat">
              <b>{{ platform.engagement }}</b> Engagement
            </span>
          </div>

          <a :href="platform.link" class="btn btn-outline btn-sm btn-block">Pregledaj statistiku</a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.platforms__loading {
  text-align: center;
  color: var(--text-muted);
}

.platforms__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.platform-card {
  padding: 26px;
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
}

.platform-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.platform-card__logo {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  color: var(--accent, var(--gold));
  background: color-mix(in srgb, var(--accent, var(--gold)) 16%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent, var(--gold)) 30%, transparent);
}

.platform-card__metric {
  text-align: right;
}

.platform-card__metric b {
  display: block;
  font-family: var(--font-heading);
  font-size: 19px;
  color: var(--text);
}

.platform-card__metric small {
  font-size: 11px;
  color: var(--text-faint);
}

.platform-card__name {
  font-size: 18px;
  margin-bottom: 8px;
}

.platform-card__desc {
  font-size: 14px;
  margin-bottom: 20px;
  min-height: 44px;
}

.platform-card__foot {
  display: flex;
  gap: 18px;
  margin-bottom: 22px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.platform-card__stat {
  font-size: 12.5px;
  color: var(--text-faint);
}

.platform-card__stat b {
  color: var(--text);
  font-weight: 600;
}

@media (max-width: 980px) {
  .platforms__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 620px) {
  .platforms__grid {
    grid-template-columns: 1fr;
  }
}
</style>
