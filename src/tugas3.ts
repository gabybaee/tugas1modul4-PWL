export {}; 

// Membuat class Lingkaran
class Lingkaran {
  jariJari: number;

  constructor(jariJari: number) {
    this.jariJari = jariJari;
  }

  // Method untuk menghitung luas lingkaran (π * r²)
  hitungLuas(): number {
    return Math.PI * Math.pow(this.jariJari, 2);
  }
}

// Membuat objek dari class Lingkaran dengan jari-jari 10
const lingkaranSaya = new Lingkaran(10);

// Menampilkan luas lingkaran
console.log(`Jari-jari lingkaran: ${lingkaranSaya.jariJari}`);
console.log(`Luas lingkaran: ${lingkaranSaya.hitungLuas()}`);