# Gelaran: Website & Kalkulator Sewa Perlengkapan Hajatan

**Gelaran** adalah website landing page sekaligus kalkulator kebutuhan acara yang dirancang untuk **UMKM rental perlengkapan hajatan** (sewa tenda, kursi, meja, sound system, karpet, dan alat prasmanan).

<img src="https://github.com/user-attachments/assets/cacd60c3-7870-4903-b299-6072545bb673" alt="Preview Website Gelaran" width="100%" />

|  |  |
|---|---|
| **Dibuat untuk** | Kompetisi VibeIT 2026 (Vibe Coding Landing Page UMKM), Informatics Expo UII |
| **Website demo** | https://gelaran-vibeit.vercel.app |
| **Video demo** | [ISI: tautan YouTube] |

## Tim

| | |
|---|---|
| **Nama tim** | Baogoo |
| **Sekolah** | SMKN 1 Cibinong |
| **Ketua tim** | Sangkara Guntur |

**Anggota:**
1. Sangkara Guntur A P
2. Advino Rahmandika T


## UMKM dan Masalah yang Diselesaikan

Gelaran dibuat untuk UMKM rental perlengkapan hajatan. Calon penyewa sering bingung menghitung berapa tenda, kursi, dan meja yang dibutuhkan, sehingga pemilik usaha harus menjawab pertanyaan yang sama berulang kali lewat chat. Kalkulator di website ini menghitung kebutuhan dan estimasi biaya, lalu menyusun rinciannya menjadi pesan WhatsApp siap kirim.

## Tujuan Pembuatan

Website ini dibuat untuk membantu penyedia jasa rental perlengkapan acara dalam:

1. **Membangun Branding & First Impression yang Kuat**
   Kami memperhatikan **first impression** pengunjung: tampilan, tipografi, hingga transisi animasi dibuat agar terasa unik, berkarakter, dan rapi. Selain menyampaikan informasi lengkap (katalog barang, pilihan paket, standar pengecekan kualitas, hingga dokumentasi acara), kualitas website itu sendiri meningkatkan kredibilitas dan kepercayaan calon klien terhadap brand.
2. **Menjangkau Lebih Banyak Calon Klien**
   Memudahkan orang menemukan layanan rental melalui web dengan informasi yang langsung jelas (area layanan, estimasi ongkos antar, alur pemesanan, dan FAQ).
3. **Mempercepat Proses Tanya Jawab di WhatsApp**
   Calon klien tidak perlu menebak-nebak berapa tenda atau kursi yang harus disewa. Melalui kalkulator interaktif, mereka bisa langsung mengisi:
   - **Jenis acara** (Pengajian/Syukuran, Khitanan, Pernikahan, atau Acara Lain)
   - **Jumlah tamu**
   - **Tanggal mulai acara & lama sewa** (otomatis menghitung rentang tanggal)
   - **Tambahan sound system**

   Sistem menghitung perkiraan jumlah tenda, kursi, meja, rentang tanggal acara, serta estimasi total biaya, lalu menyusunnya menjadi format pesan WhatsApp siap kirim. Penyedia jasa tinggal mengecek ketersediaan stok dan mengonfirmasi harga akhir.

## Catatan Data dan Sumber

Gelaran adalah **konsep brand** yang dibuat untuk Kompetisi VibeIT 2026, bukan usaha yang sudah berjalan. Harga, ongkos antar, aturan hitungan kebutuhan, standar pengecekan, dan isi galeri di website ini adalah **data contoh**.

Untuk memahami masalah yang ingin diselesaikan, tim melakukan wawancara lisan dengan salah satu pelaku usaha rental hajatan pada 21 Desember 2026. Hasilnya dipakai sebagai gambaran kebutuhan, bukan sebagai sumber angka di website.


Logo Gelaran dibuat dengan bantuan generator gambar AI dari OpenAI Image generator, lalu diolah (latar transparan dan penyesuaian warna) oleh kami. Font: **National Park** (Copyright The National Park Project Authors) dan **Golos Text** (Alexandra Korolkova dan Vitaly Kuzmin, Paratype), keduanya berlisensi [SIL Open Font License 1.1](https://openfontlicense.org/).

## Fitur Utama

- **Kalkulator Kebutuhan & Estimasi Biaya (`#hitung`)**: Menghitung kebutuhan tenda (`4×6 m`), kursi (termasuk cadangan sesuai jenis acara), meja, serta rentang tanggal otomatis, lengkap dengan tombol **Kirim ke WhatsApp**.
- **Katalog Perlengkapan (`#kit`)**: Daftar satuan item sewa beserta harga harian dengan navigasi indeks interaktif.
- **Paket Siap Pakai (`#packs`)**: Pilihan paket acara (Syukuran kecil, Pengajian, Khitanan, Pernikahan) dengan pengubah durasi sewa (1 sampai 3 hari).
- **Alur Pemesanan & Standar Pengecekan (`#how`, `#fitting`, `#care`)**: Penjelasan langkah sewa hingga 6 tahap pengecekan barang sebelum dikirim.
- **Estimasi Wilayah Antar (`#routes`), Galeri Dokumentasi (`#trips`), FAQ (`#faq`), & Kontak Gudang (`#visit`)**.

## Proses Vibe Coding

- **Alat AI yang dipakai:**
  - **Claude (Anthropic), melalui claude.ai:** analisis panduan lomba, diskusi pemilihan UMKM dan template, perancangan identitas brand, penyuntingan template (warna, font, teks, struktur halaman), pembuatan kalkulator kebutuhan, animasi penanda indeks katalog, perbaikan tampilan di laptop dan HP, serta penyusunan README dan dokumen pendukung.
  - **Generator gambar AI untuk logo:** OpenAI Image Generator. Brief dan prompt logo dirancang bersama Claude, lalu hasilnya diolah (latar transparan, penyesuaian warna) dan dipasang di website.
  - **Antigravity Agent (Google Gemini):** migrasi proyek dari `index.html` tunggal ke **Next.js (App Router) + TypeScript** dengan struktur modular (`src/app/`, `src/scripts/`, `src/styles/`), penyempurnaan UI/UX (kalkulator `100svh`, navbar pill-rounded, penyesuaian border-radius), penambahan fitur **pilih tanggal & rentang tanggal otomatis** ke pesan WhatsApp, penggantian 29 foto dan teks placeholder menjadi konten Gelaran, optimasi performa gambar (`next/image` AVIF/WebP, `sizes` responsif, `priority`, dan `loading="eager"` untuk animasi GSAP), hingga push GitHub dan deploy produksi ke Vercel.
- **Alur kerja:**
  1. Membaca panduan lomba dan menentukan kriteria yang dinilai.
  2. Menyaring ide UMKM bersama AI, lalu memilih sewa perlengkapan hajatan.
  3. Membandingkan template 8B dan memilih "Outdoor gear rental" sebagai dasar.
  4. Merancang brand Gelaran: nama, tagline, palet 3 warna, bentuk lengkung gapura.
  5. Menyunting template: warna, font, seluruh teks Bahasa Indonesia, katalog, paket, tabel wilayah antar.
  6. Menambah kalkulator kebutuhan dan integrasi pesan WhatsApp.
  7. Membuat logo dengan generator gambar AI, mengolahnya, dan memasangnya di navbar dan footer.
  8. Bermigrasi dari `index.html` tunggal ke arsitektur **Next.js + TypeScript** bersama Antigravity Agent agar kode lebih terstruktur, modular, dan siap produksi tanpa mengubah tampilan maupun animasi GSAP/Lenis.
  9. Iterasi UI & fitur secara *vibe coding*: menyempurnakan proporsi kalkulator agar pas 1 layar (`100svh`), memperhalus sudut kotak dan pill navbar, serta menambahkan pemilih tanggal mulai acara yang otomatis menghitung rentang tanggal sewa ke WhatsApp.
  10. Mengintegrasikan seluruh 29 foto asli dan konten fiktif Gelaran, lalu mengoptimalkan kecepatan muat gambar menggunakan `next/image` (AVIF/WebP) dan eager-loading khusus section animasi GSAP.
  11. Pengujian build produksi, responsivitas layar laptop dan HP, serta deployment ke Vercel.
  12. Dokumentasi (README, preview GIF, dan kredit) serta pengumpulan.
- **Contoh prompt yang paling berpengaruh** (ditulis apa adanya dari percakapan tim dengan AI):
  1. "Coba dari contoh itu kamu analisa, lalu kita buat brand fiktif sendiri, namun jelas brand identity nya, dan mungkin kita akan buat brand design baru agar tidak sama persis dengan template"
  2. "Too much color, buat 3 main color, yg pasti 1 warna netral"
  3. "bisa gak untuk animasi perpindahan si highlight box nya itu di buat magnetic, jadi ketika sudah full pindah ke suatu kotak produk dia kek magnet gitu yg pindah"
- **Masalah yang dipecahkan dengan bantuan AI:**
  - Tulisan dua kata ("Sound system", "Alat prasmanan") menimpa kotak biru penanda katalog, diselesaikan dengan ukuran kotak adaptif dan jarak antar item.
  - Tampilan HP melebar ke samping, dan teks bar katalog di HP terlalu sempit.
  - Logo tidak termuat saat `index.html` dibuka tanpa folder gambar, diselesaikan dengan menyematkan logo langsung di file (lalu diekstrak kembali ke `public/` saat migrasi ke Next.js).
  - Palet warna yang terlalu ramai, disederhanakan menjadi 3 warna utama dengan 1 warna netral.
  - Proyek awal berbasis `index.html` tunggal (dan sempat dicoba dengan Vite) tidak memenuhi kebutuhan proyek tanpa file `.html`, diselesaikan dengan migrasi penuh ke **Next.js App Router + TypeScript** sambil menjaga siklus hidup GSAP ScrollTrigger & Lenis tetap identik.
  - Waktu muat 29 foto terasa lambat dan sempat muncul jeda kosong pada animasi geser horizontal GSAP, diselesaikan dengan mengaktifkan optimasi `next/image` (konversi otomatis AVIF/WebP + `sizes` responsif) serta `loading="eager"` khusus elemen animasi GSAP.
- **Yang dikerjakan dan diputuskan sendiri oleh tim:**
  - Memilih UMKM (rental perlengkapan hajatan) dan arah brand: nama Gelaran, tagline "Kami yang gelar, Anda yang sambut", palet biru-kuning, dan pilihan font.
  - Menentukan bahwa karya harus disunting dari template, bukan dibuat dari nol.
  - Membuat logo dengan generator gambar AI dari brief tim, lalu menilai hasilnya.
  - Meninjau tiap hasil dan memberi koreksi arah (jarak, ukuran, sudut, posisi logo, rata teks).
  - Riset masalah lewat wawancara dan pemilihan foto: [ISI: sesuaikan dengan yang benar-benar dilakukan].

## Teknologi

- **Next.js (App Router)** + **TypeScript**
- **GSAP** (`ScrollTrigger`, `SplitText`) & **Lenis** untuk animasi dan smooth scrolling
- **CSS Modular** (`src/styles/layers.css`, `sections.css`, `scenes.css`)

## Struktur Proyek

```text
public/
  images/          # Foto hero, katalog, paket, dokumentasi, gudang
src/
  app/
    layout.tsx     # Metadata & font preload
    page.tsx       # Halaman utama
  scripts/
    calculator.ts  # Logika kalkulator kebutuhan, rentang tanggal, & link WhatsApp
    scenes.ts      # Animasi GSAP ScrollTrigger per section
    motion-queue.ts# Antrean inisialisasi animasi & Lenis
    navigation.ts  # Navigasi desktop & mobile
    packs.ts       # Pengubah harga paket 1-3 hari
    opening.ts     # Observer animasi hero
    footer.ts      # Handler form footer
  styles/
    layers.css     # Token warna, tipografi, dan komponen dasar
    sections.css   # Styling per section & kalkulator
    scenes.css     # Styling layout animasi scroll
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

Untuk build produksi:

```bash
npm run build
npm run start
```

## Kredit dan Lisensi

Struktur halaman dikembangkan dari template **"Outdoor gear rental"** oleh [8B](https://8b.com/), berlisensi **MIT** (Copyright (c) 2026 8B). Lihat file [`LICENSE`](./LICENSE).

**Perubahan oleh tim:** identitas brand Gelaran (nama, tagline, palet 3 warna, bentuk lengkung gapura, logo), seluruh konten dalam Bahasa Indonesia, kalkulator kebutuhan, integrasi pesan WhatsApp, penanda indeks katalog dengan efek magnetik, serta logo di navbar dan footer. Konversi ke Next.js dan TypeScript, fitur rentang tanggal otomatis, optimasi gambar, serta deployment ke Vercel dikerjakan oleh tim bersama **Antigravity Agent (Google Gemini)** melalui iterasi *vibe coding*.

## Image Sources

### Hero

| Filename | Source |
|---|---|
| `hero.jpg` | [MBO Indonesia](https://1.bp.blogspot.com/-5SRAN3mXxYk/U355odfQ33I/AAAAAAAAC6s/YTw1QVqBp9k/s1600/sewa-alat-pesta-bali.JPG) |

### Katalog (#kit)

| Filename | Source |
|---|---|
| `kit-tenda.jpg` | [Mbizmarket](https://img.mbizmarket.co.id/products/thumbs/800x800/2022/10/27/99d86ea1208f49d908ed9dd6b884cb50.jpg) |
| `kit-kursi.jpg` | [Sancho Cahaya Pesta](https://sanchocahayapesta.co.id/images/speasyimagegallery/albums/9/images/tenda-standar.jpg) |
| `kit-meja.jpg` | [Mbizmarket](https://img.mbizmarket.co.id/products/thumbs/800x800/2023/11/07/7b610e2ecbbaf8128ae66a466734c479.jpg) |
| `kit-sound.jpg` | [Parto](https://image-asset.parto.id/i/n5/63b972e09a66f91172707be8f296494a.jpg) |
| `kit-karpet.jpg` | https://www.cakrawala.co/budaya/77511123775/ribuan-jamaah-hadiri-puncak-haul-ke-125-kh-muhammad-sholeh-tsani-bungah-gresik |
| `kit-prasmanan.jpg` | [Detik Food](https://awsimages.detik.net.id/community/media/visual/2025/12/25/kambing-guling-akikah-ludes-dibungkus-tamu-serakah-curhatan-ibu-ini-viral-1766638740926.png?w=800) |

### Paket (#packs)

| Filename | Source |
|---|---|
| `pack-syukuran.jpg` | [Wix - Photo Source](https://static.wixstatic.com/media/420f35_4377abc6df1447eea908bbda39f91785~mv2.jpg/v1/fill/w_980%2Ch_625%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/420f35_4377abc6df1447eea908bbda39f91785~mv2.jpg) |
| `pack-pengajian.jpg` | [JPNN Lampung](https://cloud.jpnn.com/photo/lampung/news/normal/2022/06/05/suasana-pengajian-di-pondak-pesantren-foto-humas-pemkab-lamb-thso.jpg) |
| `pack-khitanan.jpg` | [Venta](https://storage.venta.id/venta-bucket/koleksiImage/6HwiDiWpV5IZEcSeyCAVDgHzog1bhUhJJGFM69ol.jpg) |
| `pack-pernikahan.jpg` | [Blog - Tenda Dekorasi Prasmanan](https://1.bp.blogspot.com/-UlsjQ5kFUx4/X4-3d4FDbMI/AAAAAAAAOmU/tX3L1cBYhs4M2Uvbc-7hdQM6Hh3w7jJIwCLcBGAsYHQ/s1600/tenda%2Bdekorasi%2Bprasmanan.jpg) |

### Fitting (#fitting)

| Filename | Source |
|---|---|
| `fitting-ukur.jpg` | [Mbizmarket - Pemasangan Tenda](https://img.mbizmarket.co.id/products/thumbs/800x800/2024/05/03/5940dec73eca12b04e2770d5360262c5.jpg) |
| `fitting-sound.jpg` | [Mbizmarket - Sound System](https://img.mbizmarket.co.id/products/thumbs/800x800/2023/09/04/ccce52642a50b91d176ffe0fd09aad37.jpg) |

### Jaminan 6 Pengecekan (#care)

| Filename | Source |
|---|---|
| `care-bersih.jpg` | [Photo Source](https://cdn.shopify.com/s/files/1/0770/9428/9660/articles/tuinmeubel_2.jpg?v=1763040334) |
| `care-kering.jpg` | [EcoFlow](https://ecoflow-service-eu-cdn.ecoflow.com/configurable/images/1759127974222/clean-a-tent-2.jpg) |
| `care-rangka.jpg` | [Cort.ro](https://gomagcdn.ro/domains2/cort.ro/files/product/large/cort-evenimente-3-x-8-m-eco-98182297155449966334179560876122759232.jpg) |
| `care-terpal.jpg` | [Overlanding Co](https://overlandingco.com/cdn/shop/files/S8e26fbe71554404db28f281118407511u.webp?v=1753416398&width=1445) |
| `care-kabel.jpg` | [Photo Source](https://cdn.ecommercedns.uk/files/2/252792/2/49469982/d961230-51.png) |
| `care-perbaikan.jpg` | [iFixit](https://guide-images.cdn.ifixit.com/igi/OVXaYVUtBCb5AKyZ.medium) |

### Pengiriman (#routes)

| Filename | Source |
|---|---|
| `routes-kirim.jpg` | [TriTenda](https://www.tritenda.com/assets/img/cabang/murdai/gallery-4.jpg) |

### Galeri (#trips)

| Filename | Source |
|---|---|
| `trip-1.jpg` | [Habateras](https://cdn.habateras.com/files/images/20240930-whatsapp-image-2024-09-29-at-20-58-31.jpeg) |
| `trip-2.jpg` | https://food.detik.com/info-kuliner/d-8277696/kambing-guling-akikah-ludes-dibungkus-tamu-serakah-curhatan-ibu-ini-viral |
| `trip-4.jpg` | https://siopen.balangankab.go.id/products/zealfina-audio-sound-system |
| `trip-5.jpg` | https://kukarkab.go.id/berita/2783/Warga-Perangat-Baru-Ikuti-Tabligh-Akbar-Se-Kecamatan-Marangkayu |
| `trip-6.jpg` | https://www.mbizmarket.co.id/catalog/detail/sound-system-keperluan-event-and-acara-4099796-7244712.html |

### FAQ (#faq)

| Filename | Source |
|---|---|
| `faq.jpg` | [Pikiran Rakyat](https://assets.pikiran-rakyat.com/crop/0x0%3A0x0/x/photo/2022/06/26/1206877309.jpg) |

### Kontak (#visit)

| Filename | Source |
|---|---|
| `visit-gudang.jpg` | [Provost](https://www.provost.fr/fr/media/1000x800/116-img20200611113531.jpg) |
---
© 2026 Tim Baogoo, SMKN 1 Cibinong. Baogoo Skilled Student Community.