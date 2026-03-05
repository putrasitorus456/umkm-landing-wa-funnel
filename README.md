# Landing Page UMKM + WhatsApp Funnel

Template satu halaman untuk promosi UMKM, freelancer, jasa lokal, dan agency kecil. Semua CTA mengarah ke chat WhatsApp.

## Fitur

- **Hero** + CTA WhatsApp
- **Layanan / Produk** (3 kartu)
- **Testimoni**
- **Pricing** (3 paket)
- **FAQ** (accordion)
- **Maps & Kontak**
- **Tombol WhatsApp sticky** (kanan bawah)

## Cara Pakai

1. **Ganti nomor WhatsApp**  
   Buka `script.js`, ubah `WA_CONFIG.number` (format: 6281234567890, tanpa + atau spasi).

2. **Ganti pesan default**  
   Ubah `WA_CONFIG.defaultMessage` jika ingin teks otomatis saat visitor klik chat.

3. **Sesuaikan konten**  
   Edit `index.html`: nama bisnis, layanan, harga, alamat, embed Google Maps (ganti `src` iframe di section Kontak).

4. **Jalankan**  
   Buka `index.html` di browser, atau jalankan server lokal:
   ```bash
   npx serve .
   ```
   Lalu buka http://localhost:3000

## Custom pesan per tombol (opsional)

Di HTML, tambahkan atribut `data-wa-msg="Pesan kustom"` pada link WhatsApp agar tombol itu mengirim teks berbeda.

## File

- `index.html` — struktur halaman
- `styles.css` — tampilan
- `script.js` — link WhatsApp, menu mobile, smooth scroll
