# Gelaran — Website & Kalkulator Sewa Perlengkapan Hajatan

**Gelaran** adalah website landing page sekaligus kalkulator kebutuhan acara yang dirancang khusus untuk **pelaku usaha rental perlengkapan hajatan** (sewa tenda, kursi, meja, sound system, karpet, dan alat prasmanan).

<img width="460" height="220" alt="ScreenRecording2026-12-23170018-ezgif com-video-to-gif-converter (1)" src="https://github.com/user-attachments/assets/6aded1cb-3ec3-4f15-98d5-9772dd52730a" />


**Website Demo:** https://gelaran-vibeit.vercel.app

## Tujuan Pembuatan

Website ini dibuat untuk membantu penyedia jasa rental perlengkapan acara dalam:

1. **Membangun Branding & First Impression yang Kuat**
   Kami sangat memperhatikan **First Impression** pengunjung—tampilan, tipografi, hingga transisi animasi dimaksimalkan agar terasa unik, berkarakter, dan rapi. Jadi selain menyampaikan informasi lengkap (katalog barang, pilihan paket, standar pengecekan kualitas, hingga dokumentasi acara), kualitas website itu sendiri langsung meningkatkan kredibilitas dan kepercayaan calon klien terhadap brand.
2. **Menjangkau Lebih Banyak Calon Klien**
   Memudahkan orang menemukan layanan rental melalui web dengan informasi yang langsung jelas (area layanan, estimasi ongkos antar, alur pemesanan, dan FAQ).
3. **Mempercepat Proses Tanya Jawab di WhatsApp**
   Calon klien tidak perlu lagi menebak-nebak berapa tenda atau kursi yang harus disewa. Melalui kalkulator interaktif, mereka bisa langsung mengisi:
   - **Jenis acara** (Pengajian/Syukuran, Khitanan, Pernikahan, atau Acara Lain)
   - **Jumlah tamu**
   - **Tanggal mulai acara & lama sewa** (otomatis menghitung rentang tanggal)
   - **Tambahan sound system**

   Sistem otomatis menghitung perkiraan jumlah tenda, kursi, meja, rentang tanggal acara, serta estimasi total biaya—lalu menyusunnya menjadi format pesan WhatsApp siap kirim. Penyedia jasa tinggal mengecek ketersediaan stok dan mengonfirmasi harga akhir.

## Fitur Utama

- **Kalkulator Kebutuhan & Estimasi Biaya (`#hitung`)**: Menghitung kebutuhan tenda (`4×6 m`), kursi (termasuk cadangan sesuai jenis acara), meja, serta rentang tanggal otomatis, lengkap dengan tombol **Kirim ke WhatsApp**.
- **Katalog Perlengkapan (`#kit`)**: Daftar satuan item sewa beserta harga harian dengan navigasi indeks interaktif.
- **Paket Siap Pakai (`#packs`)**: Pilihan paket acara (Syukuran kecil, Pengajian, Khitanan, Pernikahan) dengan pengubah durasi sewa (1–3 hari).
- **Alur Pemesanan & Standar Pengecekan (`#how`, `#fitting`, `#care`)**: Penjelasan langkah sewa hingga 6 tahap pengecekan barang sebelum dikirim.
- **Estimasi Wilayah Antar (`#routes`), Galeri Dokumentasi (`#trips`), FAQ (`#faq`), & Kontak Gudang (`#visit`)**.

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

---
© 2026 Baogoo Skilled Student Comunity.
