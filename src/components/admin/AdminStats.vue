<script setup>
import { ref } from 'vue'
import { useFirestoreCollection } from '../../composables/useFirestoreCollection.js'
import { stats as seedStats } from '../../data/stats.js'

const { items: stats, loading, add, update, remove } = useFirestoreCollection('stats')

const emptyForm = { icon: '⭐', label: '', value: '' }
const form = ref({ ...emptyForm })
const editingId = ref(null)
const showForm = ref(false)
const saving = ref(false)
const seeding = ref(false)

function startAdd() {
  editingId.value = null
  form.value = { ...emptyForm }
  showForm.value = true
}

function startEdit(stat) {
  editingId.value = stat.id
  form.value = { icon: stat.icon, label: stat.label, value: stat.value }
  showForm.value = true
}

function cancelForm() {
  showForm.value = false
  editingId.value = null
  form.value = { ...emptyForm }
}

async function handleSubmit() {
  saving.value = true
  try {
    if (editingId.value) {
      await update(editingId.value, { ...form.value })
    } else {
      await add({ ...form.value })
    }
    cancelForm()
  } finally {
    saving.value = false
  }
}

async function handleDelete(stat) {
  if (!confirm(`Obrisati statistiku "${stat.label}"?`)) return
  await remove(stat.id)
}

async function seedInitialData() {
  seeding.value = true
  try {
    for (const stat of seedStats) {
      await add(stat)
    }
  } finally {
    seeding.value = false
  }
}
</script>

<template>
  <div class="admin-panel">
    <div class="admin-panel__head">
      <div>
        <h2>Statistike (početna)</h2>
        <p>{{ stats.length }} kartica u statistici</p>
      </div>
      <button class="btn btn-primary btn-sm" @click="startAdd">+ Dodaj statistiku</button>
    </div>

    <p v-if="loading" class="muted">Učitavanje...</p>

    <div v-else-if="!stats.length" class="empty-state glass">
      <p>Trenutno nema statistika u bazi.</p>
      <button class="btn btn-outline btn-sm" :disabled="seeding" @click="seedInitialData">
        {{ seeding ? 'Uvozim...' : 'Uvezi početne statistike' }}
      </button>
    </div>

    <div v-if="showForm" class="admin-form glass">
      <h3>{{ editingId ? 'Izmeni statistiku' : 'Nova statistika' }}</h3>
      <form @submit.prevent="handleSubmit">
        <div class="grid-2">
          <div class="field">
            <label>Emoji ikonica</label>
            <input v-model="form.icon" type="text" required />
          </div>
          <div class="field">
            <label>Vrednost (npr. 5.3M+)</label>
            <input v-model="form.value" type="text" required />
          </div>
        </div>
        <div class="field">
          <label>Naziv</label>
          <input v-model="form.label" type="text" required placeholder="npr. Mjesečnih pregleda" />
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-outline btn-sm" @click="cancelForm">Otkaži</button>
          <button type="submit" class="btn btn-primary btn-sm" :disabled="saving">
            {{ saving ? 'Čuvanje...' : 'Sačuvaj' }}
          </button>
        </div>
      </form>
    </div>

    <div class="admin-list">
      <div v-for="stat in stats" :key="stat.id" class="admin-row glass">
        <div class="admin-row__info">
          <span>{{ stat.icon }}</span>
          <b>{{ stat.value }}</b>
          <span class="tag">{{ stat.label }}</span>
        </div>
        <div class="admin-row__actions">
          <button class="btn btn-outline btn-sm" @click="startEdit(stat)">Izmeni</button>
          <button class="btn btn-outline btn-sm danger" @click="handleDelete(stat)">Obriši</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="./admin-shared.css"></style>
