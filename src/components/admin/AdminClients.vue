<script setup>
import { ref } from 'vue'
import { useFirestoreCollection } from '../../composables/useFirestoreCollection.js'
import { clients as seedClients } from '../../data/clients.js'

const { items: clients, loading, add, update, remove } = useFirestoreCollection('clients')

const emptyForm = { name: '', category: '', description: '', image: '', link: '' }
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

function startEdit(client) {
  editingId.value = client.id
  form.value = {
    name: client.name,
    category: client.category,
    description: client.description,
    image: client.image,
    link: client.link,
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

async function handleDelete(client) {
  if (!confirm(`Obrisati klijenta "${client.name}"?`)) return
  await remove(client.id)
}

async function seedInitialData() {
  seeding.value = true
  try {
    for (const client of seedClients) {
      await add(client)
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
        <h2>Klijenti</h2>
        <p>{{ clients.length }} klijenata na sajtu</p>
      </div>
      <button class="btn btn-primary btn-sm" @click="startAdd">+ Dodaj klijenta</button>
    </div>

    <p v-if="loading" class="muted">Učitavanje...</p>

    <div v-else-if="!clients.length" class="empty-state glass">
      <p>Trenutno nema klijenata u bazi.</p>
      <button class="btn btn-outline btn-sm" :disabled="seeding" @click="seedInitialData">
        {{ seeding ? 'Uvozim...' : 'Uvezi početne klijente' }}
      </button>
    </div>

    <div v-if="showForm" class="admin-form glass">
      <h3>{{ editingId ? 'Izmeni klijenta' : 'Novi klijent' }}</h3>
      <form @submit.prevent="handleSubmit">
        <div class="grid-2">
          <div class="field">
            <label>Ime</label>
            <input v-model="form.name" type="text" required />
          </div>
          <div class="field">
            <label>Kategorija</label>
            <input v-model="form.category" type="text" required placeholder="npr. Restorani" />
          </div>
        </div>
        <div class="field">
          <label>Opis</label>
          <textarea v-model="form.description" rows="2" required></textarea>
        </div>
        <div class="grid-2">
          <div class="field">
            <label>Slika (URL, opciono)</label>
            <input v-model="form.image" type="text" placeholder="https://..." />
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
      <div v-for="client in clients" :key="client.id" class="admin-row glass">
        <div class="admin-row__info">
          <b>{{ client.name }}</b>
          <span class="tag">{{ client.category }}</span>
          <p>{{ client.description }}</p>
        </div>
        <div class="admin-row__actions">
          <button class="btn btn-outline btn-sm" @click="startEdit(client)">Izmeni</button>
          <button class="btn btn-outline btn-sm danger" @click="handleDelete(client)">Obriši</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="./admin-shared.css"></style>
