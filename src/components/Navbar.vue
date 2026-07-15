<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useContactSettings } from '../composables/useContactSettings.js'

const { contact } = useContactSettings()
const scrolled = ref(false)
const menuOpen = ref(false)
const route = useRoute()

const links = [
  { label: 'Početna', to: '/' },
  { label: 'Platforme', to: '/#platforme' },
  { label: 'Klijenti', to: '/klijenti' },
  { label: 'O nama', to: '/o-nama' },
  { label: 'Kontakt', to: '/kontakt' },
]

function handleScroll() {
  scrolled.value = window.scrollY > 12
}

function closeMenu() {
  menuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="navbar" :class="{ 'is-scrolled': scrolled }">
    <div class="container navbar__inner">
      <router-link to="/" class="brand" @click="closeMenu">
        <span class="brand__icon">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
            <path
              d="M4 10v4a2 2 0 0 0 2 2h1l2.2 4.5h2.2L9.8 16h1.7l6.5-3.4V7.4L11.5 4H6a2 2 0 0 0-2 2v4z"
              fill="currentColor"
            />
            <circle cx="19" cy="10" r="1.4" fill="currentColor" />
          </svg>
        </span>
        <span class="brand__text">
          MARKETING<b>OGLASI</b>
        </span>
      </router-link>

      <nav class="nav-links" :class="{ open: menuOpen }">
        <router-link
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          class="nav-link"
          :class="{ active: route.path === link.to }"
          @click="closeMenu"
        >
          {{ link.label }}
        </router-link>
      </nav>

      <div class="navbar__actions">
        <a :href="`tel:${contact.phone.replace(/\s+/g, '')}`" class="phone-pill">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none">
            <path
              d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z"
              fill="currentColor"
            />
          </svg>
          {{ contact.phone }}
        </a>
        <button class="burger" :class="{ open: menuOpen }" @click="menuOpen = !menuOpen" aria-label="Meni">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 20px 0;
  transition: background 0.35s ease, padding 0.35s ease, border-color 0.35s ease;
  border-bottom: 1px solid transparent;
}

.navbar.is-scrolled {
  padding: 12px 0;
  background: rgba(8, 8, 10, 0.72);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom-color: var(--border);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-heading);
}

.brand__icon {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--gold-light), var(--gold));
  color: #17140a;
  flex-shrink: 0;
}

.brand__text {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--text);
}

.brand__text b {
  color: var(--gold);
  font-weight: 700;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-muted);
  padding: 9px 16px;
  border-radius: 999px;
  transition: color 0.25s ease, background 0.25s ease;
}

.nav-link:hover {
  color: var(--text);
  background: var(--glass);
}

.nav-link.active {
  color: var(--gold);
  background: var(--gold-dim);
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.phone-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--gold);
  border: 1px solid rgba(255, 193, 7, 0.35);
  padding: 9px 18px;
  border-radius: 999px;
  transition: background 0.25s ease, transform 0.25s ease;
}

.phone-pill:hover {
  background: var(--gold-dim);
  transform: translateY(-2px);
}

.burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  width: 34px;
  height: 34px;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
}

.burger span {
  width: 16px;
  height: 2px;
  background: var(--text);
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.burger.open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.burger.open span:nth-child(2) {
  opacity: 0;
}
.burger.open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

@media (max-width: 900px) {
  .nav-links {
    position: fixed;
    top: 68px;
    left: 16px;
    right: 16px;
    flex-direction: column;
    align-items: stretch;
    background: rgba(10, 10, 12, 0.96);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 10px;
    gap: 2px;
    opacity: 0;
    pointer-events: none;
    transform: translateY(-8px);
    transition: opacity 0.25s ease, transform 0.25s ease;
    backdrop-filter: blur(16px);
  }

  .nav-links.open {
    opacity: 1;
    pointer-events: auto;
    transform: none;
  }

  .nav-link {
    padding: 12px 16px;
  }

  .phone-pill span {
    display: none;
  }

  .burger {
    display: flex;
  }
}

@media (max-width: 560px) {
  .phone-pill {
    display: none;
  }
}
</style>
