import { createApp, ref } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// state global simplu pentru login
app.config.globalProperties.$isLoggedIn = ref(false)

app.use(router)
app.mount('#app')
