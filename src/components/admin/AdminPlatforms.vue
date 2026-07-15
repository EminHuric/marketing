<script setup>
import { ref } from 'vue'
import { useFirestoreCollection } from '../../composables/useFirestoreCollection.js'
import { platforms as seedPlatforms } from '../../data/platforms.js'

const { items: platforms, loading, add, update, remove } = useFirestoreCollection('platforms')

const iconOptions = ['instagram', 'facebook', 'tiktok', 'web', 'blog', 'youtube', 'ostalo']

const emptyForm = {
  name: '',
  description: '',
  views: '',
  metricLabel: 'Pregleda / mj.',
  followers: '',
  engagement: '',
  icon: 'instagram',
  color: '#FFC107',
  link: '',
}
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

function startEdit(platform) {
  editingId.value = platform.id
  form.value = {
    name: platform.name,
    description: platform.description,
    views: platform.views,
    metricLabel: platform.metricLabel,
    followers: platform.followers,
    engagement: platform.engagement,
    icon: platform.icon,
    color: platform.color,
    link: platform.link,
  }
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

async function handleDelete(platform) {
  if (!confirm(`Obrisati platformu "${platform.name}"?`)) return
  await remove(platform.id)
}

async function seedInitialData() {
  seeding.value = true
  try {
    for (const platform of seedPlatforms) {
      const { id, ...data } = platform
      await add(data)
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
        <h2>Platforme</h2>
        <p>{{ platforms.length }} platformi na sajtu</p>
      </div>
      <button class="btn btn-primary btn-sm" @click="startAdd">+ Dodaj platformu</button>
    </div>

    <p v-if="loading" class="muted">Učitavanje...</p>

    <div v-else-if="!platforms.length" class="empty-state glass">
      <p>Trenutno nema platformi u bazi.</p>
      <button class="btn btn-outline btn-sm" :disabled="seeding" @click="seedInitialData">
        {{ seeding ? 'Uvozim...' : 'Uvezi početne platforme' }}
      </button>
    </div>

    <div v-if="showForm" class="admin-form glass">
      <h3>{{ editingId ? 'Izmeni platformu' : 'Nova platforma' }}</h3>
      <form @submit.prevent="handleSubmit">
        <div class="grid-2">
          <div class="field">
            <label>Naziv</label>
            <input v-model="form.name" type="text" required />
          </div>
          <div class="field">
            <label>Ikonica</label>
            <select v-model="form.icon">
              <option v-for="opt in iconOptions" :key="opt" :value="opt">{{ opt }}</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label>Opis</label>
          <textarea v-model="form.description" rows="2" required></textarea>
        </div>
        <div class="grid-2">
          <div class="field">
            <label>Broj pregleda</label>
            <input v-model="form.views" type="text" placeholder="npr. 3.2M" required />
          </div>
          <div class="field">
            <label>Oznaka metrike</label>
            <input v-model="form.metricLabel" type="text" />
          </div>
        </div>
        <div class="grid-2">
          <div class="field">
            <label>Pratilaca</label>
            <input v-model="form.followers" type="text" placeholder="npr. 86K" />
          </div>
          <div class="field">
            <label>Engagement</label>
            <input v-model="form.engagement" type="text" placeholder="npr. 6.8%" />
          </div>
        </div>
        <div class="grid-2">
          <div class="field">
            <label>Boja akcenta</label>
            <input v-model="form.color" type="color" />
          </div>
          <div class="field">
            <label>Link</label>
            <input v-model="form.link" type="text" placeholder="https://..." />
          </div>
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
      <div v-for="platform in platforms" :key="platform.id" class="admin-row glass">
        <div class="admin-row__info">
          <b>{{ platform.name }}</b>
          <span class="tag">{{ platform.icon }}</span>
          <span class="tag">{{ platform.views }}</span>
        </div>
        <div class="admin-row__actions">
          <button class="btn btn-outline btn-sm" @click="startEdit(platform)">Izmeni</button>
          <button class="btn btn-outline btn-sm danger" @click="handleDelete(platform)">Obriši</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="./admin-shared.css"></style>
