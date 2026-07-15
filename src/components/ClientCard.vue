<script setup>
import { computed } from 'vue'

const props = defineProps({
  client: {
    type: Object,
    required: true,
  },
})

const initials = computed(() =>
  props.client.name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
)
</script>

<template>
  <article class="client-card glass card-hover">
    <div class="client-card__media">
      <img v-if="client.image" :src="client.image" :alt="client.name" />
      <div v-else class="client-card__avatar">{{ initials }}</div>
      <span class="client-card__category">{{ client.category }}</span>
    </div>

    <div class="client-card__body">
      <h3>{{ client.name }}</h3>
      <p>{{ client.description }}</p>
      <a :href="client.link" class="btn btn-outline btn-sm btn-block">Pogledaj</a>
    </div>
  </article>
</template>

<style scoped>
.client-card {
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.client-card__media {
  position: relative;
  height: 160px;
  overflow: hidden;
  background: linear-gradient(135deg, #1a1a1e, #101012);
}

.client-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.client-card:hover .client-card__media img {
  transform: scale(1.08);
}

.client-card__avatar {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  font-family: var(--font-heading);
  font-size: 30px;
  font-weight: 700;
  color: var(--gold);
  background:
    radial-gradient(circle at 30% 20%, rgba(255, 193, 7, 0.18), transparent 60%),
    linear-gradient(135deg, #1c1c20, #0e0e11);
  transition: transform 0.5s ease;
}

.client-card:hover .client-card__avatar {
  transform: scale(1.06);
}

.client-card__category {
  position: absolute;
  top: 12px;
  left: 12px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #17140a;
  background: var(--gold);
  padding: 5px 12px;
  border-radius: 999px;
}

.client-card__body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.client-card__body h3 {
  font-size: 17px;
  margin-bottom: 8px;
}

.client-card__body p {
  font-size: 14px;
  margin-bottom: 20px;
  flex: 1;
}
</style>
