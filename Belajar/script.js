const container = document.getElementById("produk-container");

dataProduk.forEach((item) => {
  const card = document.createElement("div");
  card.className = "produk-item";
  card.innerHTML = `
    <img src="${item.gambar}" alt="${item.nama}">
    <h3>${item.nama}</h3>
    <p>${item.harga}</p>
    <button onclick="alert('Produk ${item.nama} ditambahkan ke keranjang!')">Beli</button>
  `;
  container.appendChild(card);
});
