import { defineStore } from "pinia"
import { ref, computed } from "vue"

export const useCartStore = defineStore("cart", () => {
  // State: daftar barang di keranjang
  const items = ref([])

  // Getter: total jumlah barang (dihitung otomatis)
  const totalItem = computed(() => {
    return items.value.reduce((total, item) => total + item.qty, 0)
  })

  // Getter: total harga (dihitung otomatis)
  const totalHarga = computed(() => {
    return items.value.reduce((total, item) => total + item.harga * item.qty, 0)
  })

  // Action: tambah barang. Bila sudah ada, jumlahnya (qty) bertambah
  function tambahItem(produk) {
    const existing = items.value.find((i) => i.id === produk.id)
    if (existing) {
      existing.qty++
    } else {
      items.value.push({ ...produk, qty: 1 })
    }
  }

  // Action: hapus barang dari keranjang
  function hapusItem(id) {
    items.value = items.value.filter((i) => i.id !== id)
  }

  return { items, totalItem, totalHarga, tambahItem, hapusItem }
})