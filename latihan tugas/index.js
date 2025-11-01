// let nama = "john";
// let umur = 30;
// let status_nikah = true;
// let alamat = null;

// console.log(`nama saya ${nama}, saya berumur ${umur}. "apakah kamu sudah menikah?" ${status_nikah}`);
// console.log(umur);
// console.log(status_nikah);
// console.log(alamat);

// let sekolah = "SMA Negeri 1";
// console.log(`sekolah: ${sekolah}`);
// console.log(typeof sekolah);

// let tahun_lulus = 2005;
// console.log(`umur: ${tahun_lulus}`);
// console.log(typeof tahun);


// let buku = 50000;
// let pensil = 3000
// let jumlahbuku = 2;
// let jumlahpensil = 5;

// console.log(`${buku}`);

// let totalhargabuku = parseFloat(buku) * parseFloat(jumlahbuku);
// let totalhargapensil = parseFloat(pensil) * parseFloat(jumlahpensil);
// let jumlahsemua = parseFloat(buku) * parseFloat (jumlahbuku) + parseFloat(pensil) * parseFloat(jumlahpensil) ;

// console.log(`Rincian harga---BUKU: ${jumlahbuku} buah= ${totalhargabuku}, PENSIL: ${jumlahpensil} buah= ${totalhargapensil}. Total ${jumlahsemua}`);



// console.log(`harga total= Rp. ${jumlahsemua}`);

// let nomor = 6;

// let check = nomor % 2 === 0 ? "Bilangan Genap" : "Bilangan Ganjil";

// console.log(check);


// let nilai = 60;
// let bolos = false;

// let status_KELULUSAN = nilai >= 70 && !bolos ? "lulus" : "tidak lulus";

// console.log(status_KELULUSAN);

// Switch bilangan
// let bila = prompt("masukkan angka")
// let bilb = prompt("masukkan angka 2")
// let hit = "+"

// switch (hit) {
//     case "+" :
//         console.log(bila + bilb );
        
        
//         break;

//     default:
//         break;
// }

// tugas for

// for (let no = 10; no > 0; no=no - 1) {
//     console.log(`pemograman ke ${no}`);
// }
    
//     cara membuat fungsi

// beri nama fungsi, tamabhakan ()


// latohan funciont

// let hb = 80000; 
// let persent = 20;

// let hargadiskon= hb * persent/100;
// console.log(hargadiskon);

// let total = hb - hargadiskon;
// console.log(total);

function hitDiskon(hb,persent) {
   let hargadiskon= hb * persent/100
   return hargadiskon;
   
   let total = hb - hargadiskon;
   return total;
 
}

console.log(hitDiskon(2000,20));
 

