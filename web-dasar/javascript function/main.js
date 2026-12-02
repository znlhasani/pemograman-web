// 1. Function declaration -> fungsi didefinisikan dengan kata kunci function
function sapa(nama) {
  return `Halo, ${nama}!`;
}
console.log(sapa("John"));

// 2. Function expression -> fungsi disimpan di dalam variabel
const jumlah = function (a, b) {
  return a + b;
};
console.log(jumlah(3, 5));

// 3. Arrow function -> penulisan fungsi lebih singkat
const kali = (a, b) => a * b;
console.log(kali(4, 2));

// 4. Parameter default -> nilai awal saat argumen tidak dikirim
function ucapan(nama = "Anonim") {
  return `Selamat datang, ${nama}`;
}
console.log(ucapan());
console.log(ucapan("Siti"));

// 5. Rest parameter -> menerima banyak argumen jadi array
function total(...nilai) {
  return nilai.reduce((akumulasi, angka) => akumulasi + angka, 0);
}
console.log(total(1, 2, 3, 4));

// 6. Fungsi tanpa return -> hasilnya undefined
function cetakPesan() {
  console.log("Pesan dari fungsi");
}
console.log(cetakPesan());

// 7. Rekursi -> fungsi memanggil dirinya sendiri
function faktorial(n) {
  if (n <= 1) return 1;
  return n * faktorial(n - 1);
}
console.log(faktorial(5));

// 8. Scope -> variabel lokal tidak bisa diakses dari luar fungsi
let pesanGlobal = "Dari luar fungsi";
function tampilPesan() {
  let pesanLokal = "Dalam fungsi";
  console.log(pesanGlobal, pesanLokal);
}
tampilPesan();

// 9. Callback -> fungsi dipanggil saat tombol #btn diklik
const button = document.getElementById("btn");
const judul = document.querySelector("h1");

button.addEventListener("click", function () {
  const pesan = sapa("John");
  console.log(pesan); // muncul di DevTools (F12 -> Console)
  judul.textContent = pesan; // perubahan terlihat langsung di halaman
});
