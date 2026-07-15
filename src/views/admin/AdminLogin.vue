<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '../../composables/useAuth.js'

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const { login } = useAuth()
const route = useRoute()
const router = useRouter()

async function handleSubmit() {
  error.value = ''
  loading.value = true
  try {
    await login(email.value, password.value)
    router.push(route.query.redirect || '/admin')
  } catch (e) {
    error.value = 'Pogrešan email ili lozinka.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="admin-login">
    <form class="login-card glass" @submit.prevent="handleSubmit">
      <span class="eyebrow">Admin panel</span>
      <h1>Prijava</h1>
      <p class="hint">Prijavite se da biste uređivali sadržaj sajta.</p>

      <div class="field">
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" required autocomplete="username" />
      </div>

      <div class="field">
        <label for="password">Lozinka</label>
        <input id="password" v-model="password" type="password" required autocomplete="current-password" />
      </div>

      <p v-if="error" class="error-msg">{{ error }}</p>

      <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
        {{ loading ? 'Prijavljivanje...' : 'Prijavi se' }}
      </button>
    </form>
  </section>
</template>

<style scoped>
.admin-login {
  min-height: 80vh;
  display: grid;
  place-items: center;
  padding: 40px 24px;
}

.login-card {
  width: 100%;
  max-width: 380px;
  padding: 36px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.login-card h1 {
  font-size: 26px;
  margin: 12px 0 2px;
}

.hint {
  font-size: 14px;
  margin-bottom: 6px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-muted);
}

.field input {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  padding: 12px 16px;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 14.5px;
}

.field input:focus {
  outline: none;
  border-color: var(--gold);
  background: rgba(255, 193, 7, 0.05);
}

.error-msg {
  color: #f87171;
  font-size: 13.5px;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
