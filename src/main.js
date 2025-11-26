import { createApp } from 'vue'
import App from './App.vue'
import "./main.css"
import router from "./router"

// 🔥 oh-vue-icons imports
import { OhVueIcon } from "oh-vue-icons"

const app = createApp(App)

app.component("v-icon", OhVueIcon)  // global icon component

app.use(router)

app.mount('#app')
