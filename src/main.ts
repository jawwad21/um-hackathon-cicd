import { createApp } from 'vue'
import App from './App.vue'
import router from "./router/index";
import './assets/main.css'

const app = createApp(App)

app.use(router) // This line is critical!
app.mount('#app')