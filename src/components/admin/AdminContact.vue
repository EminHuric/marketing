<script setup>
import { ref, watch } from 'vue'
import { useContactSettings } from '../../composables/useContactSettings.js'

const { contact, loading, save } = useContactSettings()

const form = ref({ phone: '', email: '', address: '', hours: '' })
const saving = ref(false)
const saved = ref(false)

watch(
  contact,
  (val) => {
    form.value = { ...val }
  },
  { immediate: true }
)

async function handleSubmit() {
  saving.value = true
  saved.value = false
  try {
    await save({ ...form.value })
    saved.value = true
    setTimeout(() => (saved.value = false), 3000)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="admin-panel">
    <div class="admin-panel__head">
      <div>
        <h2>Kontakt podaci</h2>
        <p>Prikazuju se na Kontakt strani, u Footeru i Navbaru</p>
      </div>
    </div>

    <p v-if="loading" class="muted">Učitavanje...</p>

    <form v-else class="admin-form glass" @submit.prevent="handleSubmit">
      <div class="grid-2">
        <div class="field">
          <label>Telefon</label>
          <input v-model="form.phone" type="text" required />
        </div>
        <div class="field">
          <label>Email</label>
          <input v-model="form.email" type="email" required />
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Adresa</label>
          <input v-model="form.address" type="text" required />
        </div>
        <div class="field">
          <label>Radno vrijeme</label>
          <input v-model="form.hours" type="text" />
        </div>
      </div>
      <div class="form-actions">
        <span v-if="saved" class="saved-msg">✓ Sačuvano</span>
        <button type="submit" class="btn btn-primary btn-sm" :disabled="saving">
          {{ saving ? 'Čuvanje...' : 'Sačuvaj izmene' }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped src="./admin-shared.css"></style>
<style scoped>
.saved-msg {
  color: #4ade80;
  font-size: 13.5px;
  align-self: center;
  margin-right: auto;
}
</style>
