import { ref, onUnmounted } from 'vue'
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase.js'

// Generička veza ka jednoj Firestore kolekciji (klijenti, platforme, statistike...).
// Sortira po zadatom polju (podrazumevano "order" = vreme kreiranja), automatski
// osvežava listu svima uživo.
export function useFirestoreCollection(name, orderField = 'order', direction = 'asc') {
  const items = ref([])
  const loading = ref(isFirebaseConfigured)
  const error = ref(isFirebaseConfigured ? null : 'Firebase nije podešen (vidi .env.example).')

  if (!isFirebaseConfigured) {
    return {
      items,
      loading,
      error,
      add: async () => {},
      update: async () => {},
      remove: async () => {},
    }
  }

  const q = query(collection(db, name), orderBy(orderField, direction))

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      items.value = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      loading.value = false
    },
    (err) => {
      error.value = err
      loading.value = false
    }
  )

  onUnmounted(() => unsubscribe())

  async function add(data) {
    await addDoc(collection(db, name), { ...data, order: Date.now() })
  }

  async function update(id, data) {
    await updateDoc(doc(db, name, id), data)
  }

  async function remove(id) {
    await deleteDoc(doc(db, name, id))
  }

  return { items, loading, error, add, update, remove }
}
