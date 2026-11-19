// ===== 1. AMBIL ELEMEN HTML YANG AKAN DIUBAH =====
const form = document.getElementById("form-cari");
const inputUsername = document.getElementById("input-username");
const tombolCari = document.getElementById("tombol-cari");
const loading = document.getElementById("loading");
const pesanError = document.getElementById("pesan-error");
const hasil = document.getElementById("hasil");
const avatar = document.getElementById("avatar");
const nama = document.getElementById("nama");
const bio = document.getElementById("bio");
const jumlahRepo = document.getElementById("jumlah-repo");
const linkProfil = document.getElementById("link-profil");

// ===== 2. TIGA FUNGSI UNTUK MENGATUR TAMPILAN =====

// Kondisi Loading: menampilkan "Memuat data..."
const tampilkanLoading = () => {
  loading.classList.remove("sembunyi");
  pesanError.classList.add("sembunyi");
  hasil.classList.add("sembunyi");
  tombolCari.disabled = true; // tombol dimatikan supaya tidak diklik berkali-kali
};

// Kondisi Berhasil: isi data profil lalu tampilkan
const tampilkanHasil = (data) => {
  loading.classList.add("sembunyi");
  pesanError.classList.add("sembunyi");

  avatar.src = data.avatar_url;
  nama.textContent = data.name || data.login; // bila nama kosong, pakai username
  bio.textContent = data.bio || "Pengguna ini belum menulis bio.";
  jumlahRepo.textContent = data.public_repos;
  linkProfil.href = data.html_url;

  hasil.classList.remove("sembunyi");
};

// Kondisi Error
const tampilkanError = (teks) => {
  loading.classList.add("sembunyi");
  hasil.classList.add("sembunyi");
  pesanError.textContent = teks;
  pesanError.classList.remove("sembunyi");
};

// ===== 3. Fungsi Utama: Memanggil API Github =====
const cariProfil = async (username) => {
  tampilkanLoading();

  try {
    // Minta data ke API GitHub publik
    const respons = await fetch("https://api.github.com/users/" + encodeURIComponent(username));

    // Status 404 artinya username tidak ada
    if (respons.status === 404) {
      tampilkanError("User tidak ditemukan");
      return;
    }

    // Status 403 atau 429 artinya terlalu banyak permintaan
    if (respons.status === 403 || respons.status === 429) {
      tampilkanError("Terlalu banyak pencarian. Coba lagi beberapa menit lagi.");
      return;
    }

    // Status lain yang bukan berhasil
    if (!respons.ok) {
      tampilkanError("Terjadi kesalahan. Kode: " + respons.status);
      return;
    }

    // Berhasil: ubah jawaban menjadi data lalu tampilkan
    const data = await respons.json();
    tampilkanHasil(data);
  } catch (error) {
    // Masuk ke sini bila internet mati atau tidak bisa terhubung
    tampilkanError("Gagal terhubung. Periksa koneksi internet Anda.");
  } finally {
    // Apa pun hasilnya, nyalakan lagi tombol Cari
    tombolCari.disabled = false;
  }
};

// ===== 4. Saat form dikirim =====
form.addEventListener("submit", (event) => {
  event.preventDefault(); // cegah halaman dimuat ulang

  const username = inputUsername.value.trim();

  if (username === "") {
    tampilkanError("Isi username dulu.");
    return;
  }

  cariProfil(username);
});