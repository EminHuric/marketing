import { ref } from 'vue'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../firebase.js'

const user = ref(null)
const authReady = ref(!isFirebaseConfigured)

if (isFirebaseConfigured) {
  onAuthStateChanged(auth, (u) => {
    user.value = u
    authReady.value = true
  })
}

export function useAuth() {
  async function login(email, password) {
    if (!isFirebaseConfigured) {
      throw new Error('Firebase nije podešen. Popunite .env fajl (vidi .env.example).')
    }
    await signInWithEmailAndPassword(auth, email, password)
  }

  async function logout() {
    if (!isFirebaseConfigured) return
    await signOut(auth)
  }

  return { user, authReady, login, logout }
}
