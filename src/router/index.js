import { createRouter, createWebHistory } from 'vue-router'
import { watch } from 'vue'
import Home from '../views/Home.vue'
import Clients from '../views/Clients.vue'
import About from '../views/About.vue'
import Contact from '../views/Contact.vue'
import AdminLogin from '../views/admin/AdminLogin.vue'
import AdminDashboard from '../views/admin/AdminDashboard.vue'
import { useAuth } from '../composables/useAuth.js'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/klijenti', name: 'clients', component: Clients },
    { path: '/o-nama', name: 'about', component: About },
    { path: '/kontakt', name: 'contact', component: Contact },
    { path: '/admin/login', name: 'admin-login', component: AdminLogin },
    { path: '/admin', name: 'admin', component: AdminDashboard, meta: { requiresAuth: true } },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 90 }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

function waitForAuthReady() {
  const { authReady } = useAuth()
  if (authReady.value) return Promise.resolve()
  return new Promise((resolve) => {
    const stop = watch(authReady, (ready) => {
      if (ready) {
        stop()
        resolve()
      }
    })
  })
}

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth && to.name !== 'admin-login') return true

  await waitForAuthReady()
  const { user } = useAuth()

  if (to.meta.requiresAuth && !user.value) {
    return { path: '/admin/login', query: { redirect: to.fullPath } }
  }

  if (to.name === 'admin-login' && user.value) {
    return { path: '/admin' }
  }

  return true
})

export default router
