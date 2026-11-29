<script setup>
import { ref, computed } from "vue"

// State (data yang berubah-ubah) memakai ref()
const judul = ref("")
const kategori = ref("Fiksi")
const sudahDibaca = ref(false)
const daftarBuku = ref([])

// Menambah buku ke daftar
const tambahBuku = () => {
  if (!judul.value.trim()) return   // judul kosong: berhenti

  daftarBuku.value.push({
    id: Date.now(),                 // id unik, dipakai sebagai :key
    judul: judul.value.trim(),
    kategori: kategori.value,
    selesai: sudahDibaca.value,
  })

  // Kosongkan isian setelah buku ditambah
  judul.value = ""
  kategori.value = "Fiksi"
  sudahDibaca.value = false
}

// Menghapus satu buku berdasarkan id
const hapusBuku = (id) => {
  daftarBuku.value = daftarBuku.value.filter((buku) => buku.id !== id)
}

// Computed: jumlah buku yang sudah selesai dibaca (dihitung otomatis)
const jumlahSelesai = computed(() => {
  return daftarBuku.value.filter((buku) => buku.selesai).length
})
</script>

<template>
  <div class="catatan">
    <h2>Buku Catatan</h2>

    <!-- Form input: judul, kategori (dropdown), status baca (checkbox) -->
    <form @submit.prevent="tambahBuku">
      <input v-model="judul" type="text" placeholder="Judul buku">

      <select v-model="kategori">
        <option>Fiksi</option>
        <option>Non-Fiksi</option>
        <option>Teknologi</option>
        <option>Sains</option>
      </select>

      <label>
        <input v-model="sudahDibaca" type="checkbox"> Sudah dibaca
      </label>

      <button type="submit">Tambah</button>
    </form>

    <!-- Hasil hitungan -->
    <p>Total buku: {{ daftarBuku.length }}</p>
    <p>Buku yang sudah selesai dibaca: <strong>{{ jumlahSelesai }}</strong></p>

    <p v-if="daftarBuku.length === 0">Belum ada buku. Tambahkan satu di atas.</p>

    <!-- Daftar buku memakai v-for dengan key berupa id unik -->
    <ul>
      <li v-for="buku in daftarBuku" :key="buku.id">
        <input v-model="buku.selesai" type="checkbox">
        <span :class="{ dicoret: buku.selesai }">
          {{ buku.judul }} ({{ buku.kategori }})
        </span>
        <button @click="hapusBuku(buku.id)">x</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.catatan {
  max-width: 600px;
  margin: 30px auto;
  padding: 20px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

li {
  margin: 8px 0;
}

.dicoret {
  color: #64748b;
  text-decoration: line-through;
}
</style>