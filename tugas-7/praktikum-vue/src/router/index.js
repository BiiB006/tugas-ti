import { createRouter, createWebHistory } from "vue-router"
import HomeView from "../views/HomeView.vue"
import CartView from "../views/CartView.vue"

// Daftar halaman: alamat URL dan komponen yang ditampilkan
const routes = [
  { path: "/", name: "beranda", component: HomeView },
  { path: "/cart", name: "cart", component: CartView },
]

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})

export default router