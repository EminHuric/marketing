<script setup>
import { ref, computed } from 'vue'
import { useFirestoreCollection } from '../composables/useFirestoreCollection.js'
import ClientCard from '../components/ClientCard.vue'

const { items: clients, loading } = useFirestoreCollection('clients')

const activeCategory = ref('Svi')

const categories = computed(() => ['Svi', ...new Set(clients.value.map((c) => c.category))])

const filteredClients = computed(() =>
  activeCategory.value === 'Svi' ? clients.value : clients.value.filter((c) => c.category === activeCategory.value)
)
</script>

<template>
  <section class="section clients-page">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="eyebrow">Naši klijenti</span>
        <h2>Više od <span class="gold-text">{{ clients.length }}+</span> biznisa nam vjeruje</h2>
        <p>Od restorana i apartmana do prodavnica i turističkih agencija — pomažemo im da rastu.</p>
      </div>

      <p v-if="loading" class="empty">Učitavanje klijenata...</p>

      <template v-else>
        <div class="filters" v-reveal>
          <button
            v-for="cat in categories"
            :key="cat"
            class="filter-pill"
            :class="{ active: activeCategory === cat }"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <div class="clients-grid">
          <ClientCard
            v-for="(client, i) in filteredClients"
            :key="client.id"
            :client="client"
            v-reveal="{ delay: (i % 3) * 90 }"
          />
        </div>

        <p v-if="!filteredClients.length" class="empty">Trenutno nema klijenata u ovoj kategoriji.</p>
      </template>

      <div class="cta-strip glass" v-reveal>
        <p>Pridružite se našim zadovoljnim klijentima i povećajte svoj biznis već danas.</p>
        <router-link to="/kontakt" class="btn btn-primary">Reklamiraj se sada</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 48px;
}

.filter-pill {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-muted);
  background: var(--glass);
  border: 1px solid var(--border);
  padding: 9px 20px;
  border-radius: 999px;
  transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease;
}

.filter-pill:hover {
  color: var(--text);
  border-color: var(--border-strong);
}

.filter-pill.active {
  color: #17140a;
  background: var(--gold);
  border-color: var(--gold);
}

.clients-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.empty {
  text-align: center;
  padding: 40px 0;
}

.cta-strip {
  margin-top: 64px;
  padding: 36px 40px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.cta-strip p {
  color: var(--text);
  font-size: 17px;
  font-weight: 500;
  max-width: 480px;
}

@media (max-width: 980px) {
  .clients-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 620px) {
  .clients-grid {
    grid-template-columns: 1fr;
  }

  .cta-strip {
    flex-direction: column;
    text-align: center;
  }
}
</style>
