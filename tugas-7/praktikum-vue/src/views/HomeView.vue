<script setup>
import ProductCard from "../components/ProductCard.vue"
import { useCartStore } from "../stores/cart"

const cart = useCartStore()

// Data produk (syarat minimal 3 produk berbeda)
const daftarProduk = [
  { id: 1, nama: "Keyboard Mekanik", harga: 450000, stok: 10 },
  { id: 2, nama: "Mouse Nirkabel", harga: 150000, stok: 25 },
  { id: 3, nama: "Headset Gaming", harga: 320000, stok: 5 },
  { id: 4, nama: "Webcam Full HD", harga: 275000, stok: 0 },
]

// Dipanggil saat kartu mengirim event "beli-produk"
const tambahKeCart = (produk) => {
  cart.tambahItem(produk)
}
</script>

<template>
  <div>
    <h1>Katalog Produk</h1>

    <div class="grid-produk">
      <ProductCard
        v-for="item in daftarProduk"
        :key="item.id"
        :id="item.id"
        :nama="item.nama"
        :harga="item.harga"
        :stok="item.stok"
        @beli-produk="tambahKeCart"
      />
    </div>
  </div>
</template>

<style scoped>
.grid-produk {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}
</style>