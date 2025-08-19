const produkData = [
  {
    id: 1,
    nama: "Beras Premium",
    harga: 14000,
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
    harga: 18000,
    gambar: "gula.jpeg",
  },
  {
    id: 4,
    nama: "Telur Ayam",
    harga: 27000,
    gambar: "telor.jpg",
  },
];

const produkListEl = document.getElementById("produk-list");
const keranjangListEl = document.getElementById("keranjang-list");
const totalHargaEl = document.getElementById("total-harga");
const checkoutBtn = document.getElementById("checkout");

function renderProduk() {
  produkListEl.innerHTML = "";
  produkData.forEach((produk) => {
    const el = document.createElement("div");
    el.className = "produk-item";
    el.innerHTML = `
      <img src="${produk.gambar}" alt="${produk.nama}">
      <h3>${produk.nama}</h3>
      <p>Rp${produk.harga.toLocaleString("id-ID")}</p>
      <button class="btn-beli" data-id="${produk.id}">Beli Sekarang</button>
    `;
    produkListEl.appendChild(el);
  });

  document.querySelectorAll(".btn-beli").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.getAttribute("data-id"));
      tambahKeKeranjang(id);
    });
  });
}

function loadKeranjang() {
  return JSON.parse(localStorage.getItem("keranjang")) || [];
}

function simpanKeranjang(keranjang) {
  localStorage.setItem("keranjang", JSON.stringify(keranjang));
}

function renderKeranjang() {
  const keranjang = loadKeranjang();
  keranjangListEl.innerHTML = "";
  let total = 0;

  if (keranjang.length === 0) {
    keranjangListEl.innerHTML = "<p>Keranjang kosong.</p>";
    totalHargaEl.textContent = "Total: Rp0";
    return;
  }

  keranjang.forEach((item) => {
    const subtotal = item.harga * item.jumlah;
    total += subtotal;

    const el = document.createElement("div");
    el.className = "item-keranjang";
    el.innerHTML = `
      <div class="nama-produk">${item.nama}</div>
      <input type="number" class="jumlah-input" min="1" value="${
        item.jumlah
      }" data-id="${item.id}">
      <div class="harga-produk">Rp${subtotal.toLocaleString("id-ID")}</div>
      <button class="hapus-btn" data-id="${item.id}">Hapus</button>
    `;
    keranjangListEl.appendChild(el);
  });

  totalHargaEl.textContent = `Total: Rp${total.toLocaleString("id-ID")}`;

  document.querySelectorAll(".jumlah-input").forEach((input) => {
    input.addEventListener("change", (e) => {
      const id = parseInt(e.target.getAttribute("data-id"));
      let jumlah = parseInt(e.target.value);
      if (isNaN(jumlah) || jumlah < 1) jumlah = 1;
      updateJumlah(id, jumlah);
    });
  });

  document.querySelectorAll(".hapus-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.getAttribute("data-id"));
      hapusDariKeranjang(id);
    });
  });
}

function tambahKeKeranjang(id) {
  let keranjang = loadKeranjang();
  const produk = produkData.find((p) => p.id === id);
  const index = keranjang.findIndex((item) => item.id === id);
  if (index > -1) {
    keranjang[index].jumlah++;
  } else {
    keranjang.push({ ...produk, jumlah: 1 });
  }
  simpanKeranjang(keranjang);
  renderKeranjang();
}

function updateJumlah(id, jumlah) {
  let keranjang = loadKeranjang();
  const index = keranjang.findIndex((item) => item.id === id);
  if (index > -1) {
    keranjang[index].jumlah = jumlah;
  }
  simpanKeranjang(keranjang);
  renderKeranjang();
}

function hapusDariKeranjang(id) {
  let keranjang = loadKeranjang().filter((item) => item.id !== id);
  simpanKeranjang(keranjang);
  renderKeranjang();
}

checkoutBtn.addEventListener("click", () => {
  const keranjang = loadKeranjang();
  if (keranjang.length === 0) {
    alert("Keranjang kosong!");
  } else {
    alert(`Terima kasih! Total belanja: ${totalHargaEl.textContent}`);
    localStorage.removeItem("keranjang");
    renderKeranjang();
  }
});

renderProduk();
renderKeranjang();
