/* =================================================================
   identitas.js — IDENTITAS RT di sisi aplikasi (frontend)

   Saat SiWARGA diserahkan ke RT lain, di sisi frontend cukup ubah:
     1. file ini,
     2. dua baris og:url & og:image di index.html (domain Vercel baru),
     3. gambar: aset/logo-mitra.png, aset/peta-dasar.jpg (opsional: aset/og-siwarga.png).
   Identitas lain (nama RT, alamat surat, tarif, nomor WA, kop, TTD, stempel)
   diatur dari menu Pengaturan di aplikasi, bukan di kode.
   ================================================================= */

var IDENTITAS = {
  // URL web app AppScript (Deploy → Kelola deployment → URL web app, berakhiran /exec)
  urlApi: 'https://script.google.com/macros/s/AKfycbxTY7Rdrx9rFouyj1YaQlwIugU-g1FMRdbia7e7K0qmZ-oencN_SpITipFJlw8KfyFzYg/exec',

  // Tulisan kecil di bawah logo saat splash (pasangannya: aset/logo-mitra.png)
  teksMitra: 'Bersama Griya Gamersi Lalung',

  // Isian awal alamat saat menginput anggota keluarga baru di Data Pokok
  alamatBawaan: { rt: '05', rw: '13', kel: 'Lalung', kec: 'Karanganyar', kab: 'Karanganyar' },

  // Contoh isian (placeholder) di Layanan Surat
  contohTujuanSurat: 'Bapak Lurah Lalung',
  contohPenerimaManual: 'Bapak Lurah Lalung\nKetua RW 13'
};