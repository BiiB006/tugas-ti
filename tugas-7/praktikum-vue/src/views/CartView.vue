<script setup>
import { useCartStore } from "../stores/cart"

const cart = useCartStore()
</script>

<template>
  <div>
    <h1>Keranjang Belanja</h1>

    <!-- Tampil bila keranjang kosong -->
    <p v-if="cart.items.length === 0">
      Keranjang masih kosong.
      <RouterLink to="/">Kembali ke katalog</RouterLink>
    </p>

    <!-- Daftar barang di keranjang -->
    <ul v-else>
      <li v-for="item in cart.items" :key="item.id">
        {{ item.nama }} x {{ item.qty }}
        = Rp {{ (item.harga * item.qty).toLocaleString("id-ID") }}
        <button @click="cart.hapusItem(item.id)">Hapus</button>
      </li>
    </ul>

    <h3 v-if="cart.items.length > 0">
      Total ({{ cart.totalItem }} barang):
      Rp {{ cart.totalHarga.toLocaleString("id-ID") }}
    </h3>
  </div>
</template>

<style scoped>
li {
  margin: 10px 0;
}
</style>