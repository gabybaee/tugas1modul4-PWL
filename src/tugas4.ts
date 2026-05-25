// Fungsi menggunakan Union Type (string atau number)
function sapaan(input: string | number): string {
  // Conditional: Mengecek jika input adalah string
  if (typeof input === "string") {
    return `Halo, ${input}`;
  } 
  // Conditional: Mengecek jika input adalah number
  else if (typeof input === "number") {
    return `Umur: ${input} tahun`;
  }
  
  return "Input tidak valid";
}

// Menguji fungsi dengan parameter string
console.log(sapaan("Andi")); 

// Menguji fungsi dengan parameter number
console.log(sapaan(25));
