<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../../composables/useAuth.js'
import AdminClients from '../../components/admin/AdminClients.vue'
import AdminPlatforms from '../../components/admin/AdminPlatforms.vue'
import AdminStats from '../../components/admin/AdminStats.vue'
import AdminContact from '../../components/admin/AdminContact.vue'
import AdminMessages from '../../components/admin/AdminMessages.vue'

const tabs = [
  { id: 'clients', label: 'Klijenti', component: AdminClients },
  { id: 'platforms', label: 'Platforme', component: AdminPlatforms },
  { id: 'stats', label: 'Statistike', component: AdminStats },
  { id: 'contact', label: 'Kontakt', component: AdminContact },
  { id: 'messages', label: 'Poruke', component: AdminMessages },
]

const activeTab = ref('clients')
const { user, logout } = useAuth()
const router = useRouter()

async function handleLogout() {
  await logout()
  router.push('/')
}
</script>

<template>
  <section class="admin-dashboard">
    <div class="container">
      <div class="admin-topbar">
        <div>
          <span class="eyebrow">Admin panel</span>
          <h1>Upravljanje sadržajem</h1>
          <p class="user-email">{{ user?.email }}</p>
        </div>
        <button class="btn btn-outline btn-sm" @click="handleLogout">Odjavi se</button>
      </div>

      <div class="admin-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="admin-tab"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="admin-content glass">
        <component :is="tabs.find((t) => t.id === activeTab).component" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.admin-dashboard {
  padding: 50px 0 100px;
  min-height: 80vh;
}

.admin-topbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.admin-topbar h1 {
  font-size: 28px;
  margin: 10px 0 6px;
}

.user-email {
  font-size: 13.5px;
}

.admin-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.admin-tab {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-muted);
  background: var(--glass);
  border: 1px solid var(--border);
  padding: 10px 20px;
  border-radius: 999px;
  transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease;
}

.admin-tab:hover {
  color: var(--text);
}

.admin-tab.active {
  color: #17140a;
  background: var(--gold);
  border-color: var(--gold);
}

.admin-content {
  padding: 32px;
  border-radius: var(--radius-lg);
}

@media (max-width: 640px) {
  .admin-content {
    padding: 22px;
  }
}
</style>
