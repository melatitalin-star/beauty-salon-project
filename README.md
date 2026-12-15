# BEAUTY SALON — Proyek Komputasi Bergerak

Paket ini berisi:
- `beauty-salon-backend`: REST API CRUD Node.js + Express, penyimpanan file JSON (`data/layanan.json`).
- `beauty-salon-mobile`: React Native + Expo, React Navigation, Context API, fetch, loading, pencarian/filter, dan error handling.

## Penting sebelum mulai
1. Tema salon merupakan tema di luar pilihan A–D pada lembar UTS. Minta persetujuan dosen terlebih dahulu.
2. Nama folder proyek dan nama database/file penyimpanan harus disesuaikan dengan ketentuan dosen. Backend pada paket ini memakai file JSON (`data/layanan.json`), sesuai opsi penyimpanan yang diperbolehkan.
3. Paket ini adalah source code awal yang perlu diuji pada komputer dan perangkatmu. Tidak menyertakan `node_modules`.

## A. Jalankan backend
Persyaratan: Node.js LTS terpasang.

```bash
cd beauty-salon-backend
npm install
npm start