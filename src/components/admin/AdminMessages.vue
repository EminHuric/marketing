<script setup>
import { useFirestoreCollection } from '../../composables/useFirestoreCollection.js'

const { items: messages, loading, update, remove } = useFirestoreCollection('messages', 'createdAt', 'desc')

function formatDate(ts) {
  if (!ts?.toDate) return ''
  return ts.toDate().toLocaleString('sr-RS', { dateStyle: 'medium', timeStyle: 'short' })
}

async function markRead(message) {
  await update(message.id, { read: !message.read })
}

async function handleDelete(message) {
  if (!confirm(`Obrisati poruku od "${message.name}"?`)) return
  await remove(message.id)
}
</script>

<template>
  <div class="admin-panel">
    <div class="admin-panel__head">
      <div>
        <h2>Poruke</h2>
        <p>{{ messages.length }} poruka sa kontakt forme</p>
      </div>
    </div>

    <p v-if="loading" class="muted">Učitavanje...</p>

    <div v-else-if="!messages.length" class="empty-state glass">
      <p>Još uvek nema poslatih poruka.</p>
    </div>

    <div v-else class="admin-list">
      <div v-for="message in messages" :key="message.id" class="admin-row glass" :class="{ unread: !message.read }">
        <div class="admin-row__info">
          <b>{{ message.name }}</b>
          <span v-if="!message.read" class="tag">Novo</span>
          <span class="admin-row__date">{{ formatDate(message.createdAt) }}</span>
          <p>
            <a :href="`mailto:${message.email}`">{{ message.email }}</a>
          </p>
          <p>{{ message.message }}</p>
        </div>
        <div class="admin-row__actions">
          <button class="btn btn-outline btn-sm" @click="markRead(message)">
            {{ message.read ? 'Označi nepročitano' : 'Označi pročitano' }}
          </button>
          <button class="btn btn-outline btn-sm danger" @click="handleDelete(message)">Obriši</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="./admin-shared.css"></style>
<style scoped>
.admin-row.unread {
  border-color: rgba(255, 193, 7, 0.35);
}

.admin-row__date {
  font-size: 11.5px;
  color: var(--text-faint);
}

.admin-row__info a {
  color: var(--gold);
  font-size: 13px;
}
</style>
