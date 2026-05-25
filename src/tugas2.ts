// Mendefinisikan interface Buku
interface Buku {
  judul: string;
  pengarang: string;
  tahunTerbit: number;
  tersedia: boolean;
}

// Membuat objek buku menggunakan interface Buku
const bukuSatu: Buku = {
  judul: "Pemrograman TypeScript Dasar",
  pengarang: "John Doe",
  tahunTerbit: 2024,
  tersedia: true
};

// Menampilkan semua properti dari objek
console.log("=== Informasi Buku ===");
console.log(`Judul        : ${bukuSatu.judul}`);
console.log(`Pengarang    : ${bukuSatu.pengarang}`);
console.log(`Tahun Terbit : ${bukuSatu.tahunTerbit}`);
console.log(`Status       : ${bukuSatu.tersedia ? "Tersedia" : "Dipinjam"}`);

// Atau bisa juga langsung mencetak objek utuh:
// console.log(bukuSatu);
