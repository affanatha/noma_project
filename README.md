# NOMA Studio

Website e-commerce home & living (fiktif) hasil slicing desain "NOMA Studio – Live Beautifully".
Dibuat dengan React, Vite, dan Material UI (MUI). Hanya frontend, tanpa backend atau pembayaran.

## Cara menjalankan

Prasyarat: Node.js versi LTS.

```bash
npm install
npm run dev       # development, buka http://localhost:5173
npm run build     # build produksi ke folder dist/
npm run preview   # lihat hasil build
```

## Struktur project

```
public/assets/        gambar dari NOMA Studio Asset Pack
public/assets/_original/   versi asli gambar kategori sebelum dibersihkan
src/
├── context/          CartContext.jsx (state keranjang + localStorage)
├── components/       AnnouncementBar, Navbar, HeroSection, CategoryList/Card,
│                     ProductSection, ProductCard, PromoBanner, BrandStory,
│                     Newsletter, EmailForm, Footer, ArrowButton
├── data/             categories.js, products.js, footerLinks.js, checkout.js
├── theme/theme.js    palet warna, tipografi, default komponen MUI
├── utils/            format.js, checkout.js (total + validasi), orders.js (pesanan di localStorage)
├── pages/            HomePage, CheckoutPage, OrderSuccessPage
├── App.jsx
└── main.jsx
```

## Navigasi dan detail produk

- Menu navbar menggulir halus ke section tujuannya: Home (atas), Shop (kategori, dengan dropdown ke Featured, Best Sellers, Special Offer), About (Brand Story), Journal (Newsletter, karena belum ada halaman Journal), Contact (Footer). Menu aktif mengikuti posisi scroll. Di mobile, menu ada di drawer dan menutup otomatis.
- Klik gambar atau nama produk membuka popup detail: deskripsi, spesifikasi singkat, jumlah, serta pilihan **Add to cart** (tetap di toko) atau **Checkout now** (langsung ke checkout).

## Fitur transaksi (simulasi, tanpa backend)

Alur: tambah produk -> keranjang (drawer) -> checkout -> halaman pesanan berhasil.

- Keranjang: tambah, ubah jumlah (maks 10), hapus, progres gratis ongkir. Disimpan di `localStorage` (`noma-cart`).
- Checkout: form kontak dan alamat dengan validasi (nama, email, nomor HP Indonesia, alamat, kota, kode pos 5 digit), pilihan pengiriman (Regular Rp 25.000, Express Rp 50.000), dan pembayaran (transfer VA, QRIS, COD).
- Ongkir Regular gratis untuk subtotal mulai Rp 500.000. Express selalu berbayar.
- Pesanan: nomor `NOMA-YYYYMMDD-XXXX`, disimpan di `localStorage` (`noma-orders`). Tombol "I have paid (demo)" mengubah status menjadi Paid.
- Tidak ada pembayaran sungguhan, nomor VA dan status hanya contoh, tidak ada input kartu.

## Keputusan implementasi

- **Layout**: CSS Grid untuk kategori, grid produk, promo, brand story, newsletter, dan footer. Flexbox untuk navbar, header section, dan baris di dalam card.
- **Reusable**: `ProductCard` dan `ProductSection` dipakai untuk Featured dan Best-Selling dengan data berbeda. `EmailForm` dipakai di Newsletter dan Footer. `ArrowButton` dipakai di Hero, Promo, dan Brand Story.
- **Data**: kategori dan produk disimpan di array di `src/data/` dan dirender dengan `.map()`.
- **Responsif**: navbar berubah menjadi hamburger + drawer di bawah 900 px. Hero menumpuk (teks di atas, gambar di bawah) di bawah 1200 px. Grid kategori 3 kolom (mobile) dan 6 kolom (desktop). Grid produk 2 kolom (mobile) dan 4 kolom (desktop).
- **Best-Selling memakai tombol wishlist dan cart**, berbeda dari desain, supaya semua produk bisa dibeli. Sembunyikan dengan `showActions={false}`.

## Penyesuaian asset

Beberapa file di asset pack tidak bisa dipakai apa adanya:

| File | Masalah | Solusi |
|---|---|---|
| `logo-noma-studio.png` | Kotak persegi dengan latar krem | Dipotong dan dibuat transparan |
| `category-plants/storage/textile.jpg` | Masih memuat teks label di gambar | Label dihapus, label ditulis dengan HTML. Aslinya ada di `_original/` |
| `promo-sale-banner.jpg` | Teks dan tombol sudah menyatu dengan gambar | Tidak dipakai. Promo memakai `bedroom-lifestyle-banner.jpg` seperti di desain, teks dibuat dengan HTML |
| `newsletter-banner.jpg` | Teks dan input sudah menyatu dengan gambar | Tidak dipakai. Newsletter dibuat dengan komponen MUI |
| `hero-living-room.jpg` | Sofa di tengah, tidak ada ruang kosong untuk teks | Gambar ditaruh di kanan dengan gradient |

Resolusi gambar asset pack kecil (sekitar 200 px untuk produk), jadi di layar besar gambar bisa terlihat agak buram.

## Ringkasan penggunaan AI

Bagian ini perlu Anda isi sendiri berdasarkan proses pengerjaan Anda. Contoh kerangka:

1. **Prompt yang digunakan**: (tempel prompt asli Anda)
2. **Bagian yang dibantu AI**: (misalnya setup theme, Navbar, ProductCard)
3. **Perubahan manual**: (apa yang Anda ubah atau tulis sendiri)
4. **Masalah dari hasil AI dan perbaikannya**: (contoh yang ditemukan saat pembuatan: nama ikon `PersonOutline` tidak ada di `@mui/icons-material` dan harus diganti `PersonOutlined`; gambar asset yang berisi teks harus diganti pendekatannya)
