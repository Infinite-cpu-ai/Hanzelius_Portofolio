# Rombak portofolio: tema Sealius "Langit dan Pulau Pixel"

## Tujuan

Portofolio pribadi Hanzelius dirombak total supaya memakai identitas Sealius: maskot, warna, pixel art, animasi, dan efek pointer yang satu tema. Recruiter tetap harus bisa menemukan proyek dan kontak dalam hitungan detik.

**Sukses kalau:**
- Sekali lihat terasa Sealius, bukan template.
- Semua isi yang sekarang tetap ada dan mudah dibaca.
- Nyaman di HP (lebar 375px) dan desktop.
- Bisa dipakai lewat keyboard, fokus terlihat, kontras teks minimal 4.5:1.
- `npm run build` dan `npm run lint` lolos.

**Bukan bagian kerja ini:** backend, CMS, blog, ganti bahasa, mode gelap, deploy.

**Harus dihindari:** gradient ungu dan glow, kartu kaca blur, pixel font untuk paragraf, animasi yang menghalangi membaca, klaim atau angka karangan.

## Arah yang dipertimbangkan

| Arah | Isi | Konsekuensi |
|---|---|---|
| **A. Langit dan pulau pixel (dipilih)** | Terang, tiap halaman satu pulau, proyek jadi kartu level | Paling terasa Sealius dan tetap mudah dibaca. Teks butuh panel supaya kontras. |
| B. Malam navy | Langit bintang, menu ala konsol | Kalem, tapi mirip situs lama |
| C. Game sungguhan | Peta dijelajahi dengan maskot | Seru, tapi menghalangi recruiter dan berat di HP |

Referensi: cariprint.lius.my.id. Yang diambil adalah konsistensi satu metafora fisik, bukan tampilan sticky note-nya.

## Tampilan

**Warna** (diambil dari file brand):
- Navy `#1C2059`: teks dan garis tepi
- Periwinkle `#8590D3` dan `#94ABF4`: langit dan aksen
- Lavender putih `#F1EFF9`: awan dan panel
- Kuning helm: tombol utama dan sorotan (nilai pastinya diambil dari maskot)

**Huruf:** Nunito (bulat, mendekati Arial Rounded di file brand). Pixel art hanya untuk ilustrasi, ikon, dan bingkai.

**Bentuk:** panel bertepi navy dengan sudut bertangga ala pixel dan bayangan padat tanpa blur.

**Aset:** maskot, kepala maskot, helm, controller, wordmark, dan aksen diambil dari `AFL3/00_Brand_Asset_Guide` (vektor, jadi tetap tajam) lalu dijadikan SVG. Awan dan pulau digambar baru mengikuti gaya pitch deck. `Sealius_logo.svg` versi lama tidak dipakai.

## Halaman

Lima route dan `HashRouter` tetap.

- **Home:** langit dengan awan berlapis, nama, peran, dua tombol, foto dalam bingkai pixel (klik tetap membalik foto), maskot mengintip dari awan. Tiga statistik jadi slot inventory di atas pulau.
- **About:** pendidikan sebagai jalur dengan bendera checkpoint. Skill sebagai grid inventory per kategori.
- **Projects:** kartu level berisi screenshot, nama, peran, dan tag. Klik membuka detail dalam dialog (Esc menutup, panah kiri/kanan pindah proyek).
- **Achievements:** rak trofi untuk penghargaan, papan untuk pengalaman organisasi.
- **Contact:** tanpa form. Kiri: email (dengan tombol salin), WhatsApp, lokasi, GitHub, LinkedIn. Kanan: maskot besar di atas es yang bereaksi terhadap tiap kontak (lihat "Maskot").
- **Navbar:** kepala maskot dan tulisan "Hanzelius", menu lipat di HP.
- **Footer:** laut pixel dengan ombak bergerak, maskot berenang, wordmark Sealius, dan ikon kontak ringkas.
- **Favicon:** kepala maskot, menggantikan crest emas.

## Gerak

- Awan bergeser pelan berlapis (parallax), pulau mengambang dengan langkah patah-patah ala pixel.

**Maskot** punya banyak gerakan, bukan satu animasi berulang, dan tanpa ajakan seperti "Send me mail":
- Diam: bernapas, berkedip, sesekali melambai atau mengibas ekor.
- Lama tidak ada gerakan: tertidur dengan "Zzz", lalu bangun kaget saat pointer bergerak.
- Diklik: bergantian lompat, berguling, dan kaget, dengan letupan bintang.
- Sorot kontak: amplop (email), melambai (WhatsApp), main controller (GitHub), pakai helm dengan bangga (LinkedIn). Salin email: bersorak.
- Tiap halaman memakai pose yang berbeda: mengintip (Home), membaca (About), main controller (Projects), bersorak (Achievements), berenang (footer).
- Ganti halaman memakai sapuan awan pixel, di bawah setengah detik.
- Konten muncul saat di-scroll, sekali saja.

## Pointer

Aktif hanya untuk mouse atau trackpad.

- Panah pixel lewat CSS `cursor`, jadi tidak ada lag. Kolom teks tetap memakai kursor teks.
- Jejak gelembung pixel kecil saat bergerak.
- Di atas tombol, tautan, atau kartu, empat siku kuning "mengunci" mengelilingi elemen.
- Klik memunculkan letupan bintang pixel.
- Maskot menoleh ke arah pointer.

Jejak dan letupan digambar di satu canvas yang berhenti saat tidak ada partikel. Kalau perangkat meminta gerak dikurangi, semua animasi dan partikel mati.

## Teknis

React, Vite, dan framer-motion yang sudah ada. Satu-satunya tambahan: paket font Nunito. `CustomCursor`, `SpotlightCard`, dan `Magnetic` diganti. Data proyek, penghargaan, dan skill dipakai apa adanya.

## Diserahkan ke pembuat

Komposisi tiap pulau, ukuran dan timing animasi, pemecahan komponen, dan cara mengekstrak aset.
