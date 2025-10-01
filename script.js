// Script JS
const nama = "Abdul Malik";
let statusPekerjaan = "Mahasiswa";

// Ubah Nilai Variabel
statusPekerjaan = "Fullstack Developer Junior";

// Tampilkan di console browser
console.log("Nama: " + nama);
console.log("Pekerjaan: " + statusPekerjaan);

const tombolUbahJudul = document.getElementById("tombol-ubah-judul");
const judul = document.querySelector(".judul-utama");

tombolUbahJudul.addEventListener("click", function () {
  judul.textContent = "Halo Salam Kenal! Saya Fullstack Developer Junior.";
  judul.style.color = "Orange";
});
