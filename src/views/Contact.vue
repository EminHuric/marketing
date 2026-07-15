<script setup>
import { reactive, ref, computed } from 'vue'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase.js'
import { useContactSettings } from '../composables/useContactSettings.js'

const { contact } = useContactSettings()

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const submitted = ref(false)
const submitError = ref(false)
const sending = ref(false)

async function handleSubmit() {
  if (!isFirebaseConfigured) {
    submitError.value = true
    return
  }
  sending.value = true
  submitError.value = false
  try {
    await addDoc(collection(db, 'messages'), {
      name: form.name,
      email: form.email,
      message: form.message,
      read: false,
      createdAt: serverTimestamp(),
    })
    submitted.value = true
    form.name = ''
    form.email = ''
    form.message = ''
    setTimeout(() => {
      submitted.value = false
    }, 4000)
  } catch (e) {
    submitError.value = true
  } finally {
    sending.value = false
  }
}

const contactInfo = computed(() => [
  {
    label: 'Telefon',
    value: contact.value.phone,
    href: `tel:${contact.value.phone.replace(/\s+/g, '')}`,
    icon: '📞',
  },
  {
    label: 'Email',
    value: contact.value.email,
    href: `mailto:${contact.value.email}`,
    icon: '✉️',
  },
  {
    label: 'Adresa',
    value: contact.value.address,
    href: null,
    icon: '📍',
  },
])
</script>

<template>
  <section class="section contact-page">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="eyebrow">Kontakt</span>
        <h2>Pošaljite nam <span class="gold-text">poruku</span></h2>
        <p>Javite nam se i rado ćemo vam predložiti najbolju platformu za vaš biznis.</p>
      </div>

      <div class="contact-grid">
        <div class="contact-info" v-reveal>
          <div v-for="item in contactInfo" :key="item.label" class="info-card glass card-hover">
            <span class="info-card__icon">{{ item.icon }}</span>
            <div>
              <small>{{ item.label }}</small>
              <a v-if="item.href" :href="item.href">{{ item.value }}</a>
              <span v-else>{{ item.value }}</span>
            </div>
          </div>

          <div class="info-note glass">
            <b>Radno vrijeme</b>
            <p>{{ contact.hours }}</p>
          </div>
        </div>

        <form class="contact-form glass" @submit.prevent="handleSubmit" v-reveal="{ delay: 120 }">
          <div class="field">
            <label for="name">Ime i prezime</label>
            <input id="name" v-model="form.name" type="text" placeholder="Unesite vaše ime" required />
          </div>

          <div class="field">
            <label for="email">Email</label>
            <input id="email" v-model="form.email" type="email" placeholder="email@primer.com" required />
          </div>

          <div class="field">
            <label for="message">Poruka</label>
            <textarea id="message" v-model="form.message" rows="5" placeholder="Vaša poruka..." required></textarea>
          </div>

          <button type="submit" class="btn btn-primary btn-block" :disabled="sending">
            {{ sending ? 'Slanje...' : 'Pošalji poruku' }}
          </button>

          <transition name="fade">
            <p v-if="submitted" class="success-msg">✓ Hvala! Vaša poruka je uspešno poslata.</p>
            <p v-else-if="submitError" class="error-msg-form">Greška pri slanju. Pokušajte ponovo.</p>
          </transition>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 32px;
  align-items: start;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.info-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 22px;
  border-radius: var(--radius-md);
}

.info-card__icon {
  font-size: 22px;
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: var(--gold-dim);
}

.info-card small {
  display: block;
  color: var(--text-faint);
  font-size: 12px;
  margin-bottom: 4px;
}

.info-card a,
.info-card span {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.info-card a:hover {
  color: var(--gold);
}

.info-note {
  padding: 20px 22px;
  border-radius: var(--radius-md);
}

.info-note b {
  display: block;
  font-family: var(--font-heading);
  margin-bottom: 6px;
  color: var(--gold);
  font-size: 14px;
}

.info-note p {
  font-size: 13.5px;
}

.contact-form {
  padding: 34px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 20px;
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

.field input,
.field textarea {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  padding: 13px 16px;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 14.5px;
  resize: vertical;
  transition: border-color 0.25s ease, background 0.25s ease;
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--gold);
  background: rgba(255, 193, 7, 0.05);
}

.field input::placeholder,
.field textarea::placeholder {
  color: var(--text-faint);
}

.success-msg {
  text-align: center;
  color: #4ade80;
  font-size: 14px;
  font-weight: 500;
}

.error-msg-form {
  text-align: center;
  color: #f87171;
  font-size: 14px;
  font-weight: 500;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
