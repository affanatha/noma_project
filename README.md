# NOMA Studio

Website e-commerce home & living fiktif hasil slicing desain **"NOMA Studio – Live Beautifully"**. Website ini menghadirkan konsep toko online perlengkapan rumah yang mengutamakan kenyamanan, kesederhanaan, dan estetika modern.

Project ini dibangun menggunakan React, Vite, dan Material UI (MUI). Seluruh fitur transaksi berjalan di sisi frontend menggunakan data simulasi tanpa backend, database, maupun pembayaran sungguhan.

## Tech Stack

- **React** `^19.3.1` — Library untuk membangun antarmuka pengguna.
- **React DOM** `^19.3.1` — Menghubungkan React dengan DOM browser.
- **Vite** `^8.4.2` — Development server dan build tool.
- **Material UI** `^9.6.0` — Library komponen UI.
- **MUI Icons** `^9.6.0` — Koleksi ikon Material UI.
- **Emotion React** `^11.14.0` — Styling berbasis CSS-in-JS.
- **Emotion Styled** `^11.14.1` — Styling komponen menggunakan Emotion.
- **JavaScript (JSX)** — Bahasa pemrograman untuk implementasi komponen React.

## Fitur Website

### 1. Homepage
- Announcement Bar untuk menampilkan informasi promo.
- Navbar dengan navigasi antar-section.
- Hero Section sebagai tampilan utama website.
- Category Section untuk menampilkan kategori produk.
- Featured Products dan Best-Selling Products.
- Promotional Banner.
- Brand Story.
- Newsletter dengan validasi email.
- Footer berisi informasi dan navigasi website.

### 2. Navigasi dan Detail Produk
- Navigasi navbar menggunakan smooth scrolling.
- Menu Shop memiliki navigasi ke kategori dan section produk.
- Menu About mengarah ke Brand Story.
- Menu Journal diarahkan ke Newsletter karena belum tersedia halaman Journal.
- Menu Contact mengarah ke Footer.
- Navigasi mobile menggunakan Drawer.
- Klik gambar atau nama produk untuk membuka popup detail produk.
- Popup menampilkan deskripsi, spesifikasi singkat, jumlah produk, dan pilihan transaksi.

### 3. Shopping Cart
- Menambahkan produk ke keranjang.
- Mengubah jumlah produk dengan batas maksimal 10.
- Menghapus produk dari keranjang.
- Menampilkan progres untuk mendapatkan gratis ongkir.
- Menyimpan data keranjang menggunakan localStorage dengan key `noma-cart`.

### 4. Checkout
- Form kontak dan alamat pelanggan.
- Validasi nama, email, nomor HP Indonesia, alamat, kota, dan kode pos.
- Pilihan pengiriman Regular dan Express.
- Pilihan pembayaran Transfer VA, QRIS, dan COD.
- Gratis ongkir Regular untuk subtotal minimal Rp500.000.
- Express tetap dikenakan biaya pengiriman.

### 5. Order Success
- Menampilkan halaman pesanan berhasil.
- Membuat nomor pesanan dengan format `NOMA-YYYYMMDD-XXXX`.
- Menyimpan riwayat pesanan menggunakan localStorage dengan key `noma-orders`.
- Tombol "I have paid (demo)" untuk simulasi perubahan status pembayaran menjadi Paid.

**Catatan:** Seluruh proses checkout dan pembayaran hanya simulasi frontend. Tidak ada transaksi atau pembayaran sungguhan.

## Struktur Project

```text
noma-studio/
├── public/
│   └── assets/
│       ├── _original/
│       └── ... (gambar dan aset website)
├── src/
│   ├── context/
│   │   └── CartContext.jsx
│   ├── components/
│   │   ├── AnnouncementBar.jsx
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── CategoryList.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── ProductSection.jsx
│   │   ├── ProductCard.jsx
│   │   ├── PromoBanner.jsx
│   │   ├── BrandStory.jsx
│   │   ├── Newsletter.jsx
│   │   ├── EmailForm.jsx
│   │   ├── Footer.jsx
│   │   └── ArrowButton.jsx
│   ├── data/
│   │   ├── categories.js
│   │   ├── products.js
│   │   ├── footerLinks.js
│   │   └── checkout.js
│   ├── theme/
│   │   └── theme.js
│   ├── utils/
│   │   ├── format.js
│   │   ├── checkout.js
│   │   └── orders.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── CheckoutPage.jsx
│   │   └── OrderSuccessPage.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Menjalankan Project Secara Lokal

Pastikan Node.js sudah terinstal pada komputer.

### 1. Clone repository

```bash
git clone https://github.com/affanatha/noma_project.git
```

### 2. Masuk ke folder project

```bash
cd noma_project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Jalankan development server

```bash
npm run dev
```

Buka alamat berikut pada browser:

`http://localhost:5173`

### 5. Build untuk produksi

```bash
npm run build
```

Hasil build akan disimpan di folder `dist/`.

### 6. Preview hasil build

```bash
npm run preview
```

## Keputusan Implementasi

### Layout
- Menggunakan CSS Grid untuk kategori, daftar produk, promo, brand story, newsletter, dan footer.
- Menggunakan Flexbox untuk navbar, header section, dan elemen di dalam card.
- Menggunakan responsive layout untuk menyesuaikan tampilan desktop dan mobile.

### Reusable Components
- `ProductCard` digunakan kembali untuk Featured dan Best-Selling Products dengan data berbeda.
- `ProductSection` digunakan untuk menampilkan beberapa section produk.
- `EmailForm` digunakan pada Newsletter dan Footer.
- `ArrowButton` digunakan pada Hero, Promo, dan Brand Story.

### Data Management
- Data kategori dan produk disimpan dalam array di folder `src/data/`.
- Data ditampilkan menggunakan method `.map()`.
- State keranjang dikelola menggunakan React Context.
- localStorage digunakan untuk menyimpan data keranjang dan pesanan.

### Responsivitas
- Navbar berubah menjadi hamburger menu dan Drawer pada layar mobile.
- Hero menggunakan layout responsif.
- Grid kategori dan produk menyesuaikan ukuran layar.
- Komponen disesuaikan agar tetap nyaman digunakan pada berbagai ukuran perangkat.

## Penyesuaian Asset

Beberapa aset dari asset pack memerlukan penyesuaian sebelum digunakan.

| File | Masalah | Solusi |
|---|---|---|
| `logo-noma-studio.png` | Memiliki latar belakang krem | Dipotong dan dibuat transparan |
| `category-plants/storage/textile.jpg` | Memuat teks label pada gambar | Label dihapus dan diganti menggunakan HTML |
| `promo-sale-banner.jpg` | Teks dan tombol menyatu dengan gambar | Menggunakan `bedroom-lifestyle-banner.jpg` dengan teks HTML |
| `newsletter-banner.jpg` | Teks dan input menyatu dengan gambar | Newsletter dibuat menggunakan komponen MUI |
| `hero-living-room.jpg` | Tidak memiliki ruang kosong untuk teks | Gambar ditempatkan di kanan dengan gradient |

Resolusi beberapa gambar produk relatif kecil sehingga dapat terlihat kurang tajam pada layar berukuran besar.

## AI-Assisted Development Workflow

Project NOMA Studio dikembangkan dengan bantuan AI untuk mendukung proses implementasi website berdasarkan desain yang diberikan.

### 1. Analisis Desain
- Mengidentifikasi section dan komponen yang dibutuhkan berdasarkan desain NOMA Studio.
- Memahami susunan layout dan kebutuhan tampilan website.
- Menyesuaikan implementasi dengan desain referensi.

### 2. Implementasi dengan Bantuan AI
- Membantu setup project React, Vite, dan Material UI.
- Membantu pembuatan komponen Navbar, Hero Section, Category, Product, Promo Banner, Brand Story, Newsletter, dan Footer.
- Membantu implementasi fitur keranjang dan checkout simulasi.
- Membantu pengaturan responsive layout dan penggunaan asset.

### 3. Penyesuaian Manual
- Mengubah judul Hero Section dari "Make room for better living" menjadi "Make your home feel beautiful".
- Perubahan dilakukan secara manual melalui VS Code pada file `src/components/HeroSection.jsx`.
- Tujuan perubahan adalah menyesuaikan teks tampilan utama website sekaligus memahami struktur komponen React.

### 4. Version Control
- Menggunakan Git untuk mengelola perubahan source code.
- Menggunakan GitHub sebagai repository penyimpanan project.
- Melakukan commit dan push untuk memperbarui source code.

### 5. Tools yang Digunakan
- Visual Studio Code sebagai code editor.
- AI chat sebagai alat bantu dalam proses pengembangan.
- Git dan GitHub untuk version control.

**Catatan:** MUI MCP, Ponytail, dan Antigravity tidak dicantumkan sebagai tools yang digunakan karena tidak digunakan dalam proses yang didokumentasikan di sini.

## Masalah dan Perbaikan

Beberapa kendala yang ditemukan selama proses implementasi antara lain:

| Masalah | Solusi |
|---|---|
| Beberapa nama ikon MUI tidak ditemukan | Menyesuaikan nama ikon dengan ekspor yang tersedia |
| Beberapa gambar memiliki teks bawaan | Menggunakan gambar alternatif dan membuat teks melalui komponen HTML |
| Layout gambar Hero tidak sesuai desain | Menyesuaikan posisi gambar dan gradient |
| Logo memiliki latar belakang | Melakukan penyesuaian aset logo |

## Repository

Source code project tersedia di GitHub:

https://github.com/affanatha/noma_project

---

**NOMA Studio — Live Beautifully**

Frontend E-Commerce Project | React + Vite + Material UI