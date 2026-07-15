<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import { isFirebaseConfigured } from './firebase.js'
</script>

<template>
  <div class="app-shell">
    <div v-if="!isFirebaseConfigured" class="config-banner">
      ⚠️ Firebase nije povezan — popunite <code>.env</code> fajl (vidi <code>.env.example</code>) da bi klijenti,
      platforme, statistike i kontakt podaci radili.
    </div>
    <Navbar />
    <main>
      <router-view v-slot="{ Component, route }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}

.config-banner {
  background: #7a1f1f;
  color: #fff;
  text-align: center;
  font-size: 13px;
  padding: 10px 20px;
  line-height: 1.5;
}

.config-banner code {
  background: rgba(255, 255, 255, 0.15);
  padding: 1px 6px;
  border-radius: 4px;
}

.page-enter-active,
.page-leave-active {
  transition: opacity 0.25s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>
