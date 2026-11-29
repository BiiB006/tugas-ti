import { createApp } from "vue"
import { createPinia } from "pinia"
import App from "./App.vue"
import router from "./router"
import "./style.css"

const app = createApp(App)
app.use(createPinia())   // menyalakan Pinia
app.use(router)          // menyalakan Router
app.mount("#app")