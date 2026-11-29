<script setup>
import { useCartStore } from "./stores/cart"

const cart = useCartStore()
</script>

<template>
  <header class="navbar">
    <h2>Toko Praktikum</h2>
    <nav>
      <RouterLink to="/">Beranda</RouterLink>
      <RouterLink to="/cart">Keranjang ({{ cart.totalItem }})</RouterLink>
    </nav>
  </header>

  <main class="konten">
    <!-- Halaman yang aktif tampil di sini -->
    <RouterView />
  </main>
</template>

<style>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background-color: #0f172a;
}

.navbar h2 {
  margin: 0;
  color: white;
}

.navbar nav {
  display: flex;
  gap: 20px;
}

.navbar a {
  color: #e2e8f0;
  text-decoration: none;
}

.navbar a.router-link-exact-active {
  color: white;
  font-weight: bold;
}

.konten {
  max-width: 1000px;
  margin: 0 auto;
  padding: 30px 20px;
}
</style>