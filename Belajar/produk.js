// Data Produk
const produkData = [
  {
    id: 1,
    nama: "Beras Premium",
    harga: 12000,
    gambar: "beras.jpg",
  },
  {
    id: 2,
    nama: "Minyak Goreng",
    harga: 15000,
    gambar: "minyak.jpg",
  },
  {
    id: 3,
    nama: "Gula Pasir",
    harga: 14000,
    gambar: "gula.jpeg",
  },
  {
    id: 4,
    nama: "Telur Ayam",
    harga: 22000,
    gambar: "telor.jpg",
  },
];

// Fungsi Render Produk
function renderProduk() {
  const container = document.getElementById("produk-container");
  container.innerHTML = "";
  produkData.forEach((produk) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="img/${produk.gambar}" alt="${produk.nama}">
      <h3>${produk.nama}</h3>
      <p>Rp ${produk.harga.toLocaleString()}</p>
      <button onclick="tambahKeKeranjang(${produk.id})">Tambah</button>
    `;
    container.appendChild(card);
  });
}

// Fungsi Keranjang (versi sederhana)
let keranjang = [];

function tambahKeKeranjang(id) {
  const produk = produkData.find((p) => p.id === id);
  keranjang.push(produk);
  alert(`${produk.nama} ditambahkan ke keranjang.`);
  console.log(keranjang); // Debugging: cek isi keranjang
}

// Fungsi Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("open");
});

// Jalankan saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  renderProduk();
});
