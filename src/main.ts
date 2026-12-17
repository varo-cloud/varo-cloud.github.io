import { createApp } from 'vue'
import '@/styles/global.css'
import SunsetApp from './SunsetApp.vue'

// Product has been discontinued: mount only the standalone sunset page.
// No router, API, analytics or auth — the backend is no longer required.
// The original bootstrap is preserved in git history (before the sunset commit).
createApp(SunsetApp).mount('#app')
