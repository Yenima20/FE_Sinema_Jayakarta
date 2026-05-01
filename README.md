# Sinema Jayakarta Frontend

Next.js frontend untuk katalog film dengan integrasi ke API lokal.

## Fitur
- Daftar film dengan cover, judul, tahun rilis, sutradara
- Detail film dengan sinopsis lengkap
- Halaman tambah film
- Halaman edit film
- Hapus film langsung di daftar
- Bootstrap responsif

## Setup
1. Pastikan backend berjalan di `http://localhost:3000`
2. Install dependensi:
   ```bash
   npm install
   ```
3. Jalankan frontend:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3001`

## Catatan
Aplikasi frontend menggunakan `NEXT_PUBLIC_API_BASE_URL` jika ingin mengubah alamat API lokal.
