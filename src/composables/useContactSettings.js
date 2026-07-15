import { ref, onUnmounted } from 'vue'
import { doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase.js'

const defaults = {
  phone: '065 307 4733',
  email: 'marketingoglasi@gmail.com',
  address: 'Prijepolje, Srbija',
  hours: 'Ponedeljak – Petak: 08:00 – 20:00',
}

// Kontakt podaci se čuvaju u jednom Firestore dokumentu: settings/contact
export function useContactSettings() {
  const contact = ref({ ...defaults })
  const loading = ref(isFirebaseConfigured)

  if (!isFirebaseConfigured) {
    return { contact, loading, save: async () => {}, defaults }
  }

  const contactRef = doc(db, 'settings', 'contact')

  const unsubscribe = onSnapshot(contactRef, (snap) => {
    contact.value = snap.exists() ? { ...defaults, ...snap.data() } : { ...defaults }
    loading.value = false
  })

  onUnmounted(() => unsubscribe())

  async function save(data) {
    await setDoc(contactRef, data, { merge: true })
  }

  return { contact, loading, save, defaults }
}
