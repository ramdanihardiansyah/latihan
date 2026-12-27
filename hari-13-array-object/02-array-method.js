const produk = [
    { id: 1, nama: 'Laptop', harga: 10000000, stok: 5 },
    { id: 2, nama: 'Smartphone', harga: 5000000, stok: 0 },
    { id: 3, nama: 'Tablet', harga: 3000000, stok: 8 },
    { id: 4, nama: 'Headphone', harga: 1000000, stok: 15 },
    { id: 5, nama: 'Smartwatch', harga: 2000000, stok: 12 }
];

// Cetak daftar "Laptop - Rp 9.000.000" dengan forEach.

produk.forEach((item, index) => {
    if (index === 0) {
        console.log(`${item.nama} - ${item.harga.toLocaleString("id-ID")}`);
    }
});

// Buat array harga setelah diskon 10% dengan map.

// const namaProduk = produk.map((p) => p.nama);
// const diskon = produk.map((d) => d.harga * 10 / 100 );
// const setelahDiskon = produk.map((p) => p.harga - (p.harga * 10) / 100);
// console.log(setelahDiskon);

const hasilProduk = produk.map((p) => {
  const nominalDiskon = (p.harga * 10) / 100;
  return {
    nama: p.nama,
    diskon: nominalDiskon,
    hargaAkhir: p.harga - nominalDiskon
  };
});

console.log(hasilProduk);


// Ambil produk yang stoknya habis, dan produk yang harganya di atas 1 juta.

const produk1 = produk
  .filter((p) => p.stok === 0)
  .filter((p) => p.harga > 1000000);
console.log(produk1);

// Cari produk dengan id === 3, lalu coba cari id === 99 dan tangani hasilnya.

const id3 = produk.find((p) => p.id === 3);
console.log(id3);
const id99 = produk.find((p) => p.id === 99);
console.log(id99 ? id99 : "Produk dengan ID 99 tidak ditemukan");

// Cek: apakah ada produk berstok habis? Apakah semua produk berharga di atas Rp100.000?

console.log(produk.some((p) => p.stok ===0));
console.log(produk.some((p) => p.harga > 100000));

// Hitung total nilai stok dengan reduce, dan temukan harga termahal dengan reduce.

const data = produk.map((p) => p.stok);
const totalStok = data.reduce((akumulator, n) => akumulator + n, 0);
console.log(totalStok);

const totalNilaiStok = produk.reduce((akumulator, p) => akumulator + (p.harga * p.stok), 0);

const hargaTermahal = produk.reduce((maks, p) => {
  return p.harga > maks ? p.harga : maks;
}, 0);

console.log("Total Unit Stok:", totalStok);
console.log("Total Nilai Stok:", totalNilaiStok);
console.log("Harga Termahal:", hargaTermahal);

// Urutkan produk dari termurah ke termahal, dan nama A-Z, tanpa mengubah array asli.

const dataHarga = produk.map((p) => p.harga);
console.log([...dataHarga].sort((a, b) => a - b));

// Chaining: nama produk yang tersedia, diurutkan dari termahal, hanya 2 teratas (slice).

const duaTermahal = produk
  .filter((p) => p.stok > 0)
  .sort((a, b) => b.harga - a.harga)
  .slice(0, 2)
  .map((p) => p.nama);

console.log(duaTermahal);

// Tebak dulu: hasil [1,2,3].map(n => { n * 2 }) itu apa? (Jawabannya [undefined, undefined, undefined]. Jelaskan di komentar kenapa, petunjuk: kurung kurawal dan return dari Hari 12.)



// const namaMurahTersedia = produk
//     .filter((p) => p.stok > 0)
//     .filter((p) => p.harga < 3000000)
//     .map((p) => p.nama);
// console.log(namaMurahTersedia);


// produk.forEach((item) => {
//     console.log(`${item.nama}: Rp ${item.harga.toLocaleString("id-ID")}`);
// });

// const angka = [1, 2, 3, 4];
// const dikali2 = angka.map((n) => n * 2);
// console.log(dikali2);
// console.log(angka);

// const namaProduk = produk.map((p) => p.nama);
// console.log(namaProduk);

// const mouse = produk.find((p) => p.nama === "Mouse");
// console.log(mouse);

// const tidakAda = produk.find((p) => p.nama === "Printer");
// console.log(tidakAda);

// const angka3 = [10, 20, 30];
// console.log([...angka3].sort((a, b) => b - a));