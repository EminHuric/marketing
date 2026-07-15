import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { revealDirective } from './composables/useReveal.js'
import './assets/main.css'

const app = createApp(App)

app.directive('reveal', revealDirective)
app.use(router)
app.mount('#app')
