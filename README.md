# Accessories Purchase & Validation — Readme

## Ringkas
- Proyek Laravel + React untuk pencatatan pembelian aksesoris oleh Petugas A dan validasi oleh Petugas B.
- Role‐based access, audit `user_id`, dan logika validasi (`qty_b === qty_a` → `valid`, selain itu `invalid`).

## Teknologi
- Backend: Laravel 10, Sanctum, MySQL
- Frontend: React + Vite

## Persiapan
1. Siapkan `.env` (database MySQL wajib) dan set `APP_URL=http://127.0.0.1:8000`.
2. Install dependencies:
   ```bash
   composer install
   npm install
   ```
3. Migrasi database:
   ```bash
   php artisan migrate
   ```

## Menjalankan
```bash
php artisan serve   # http://127.0.0.1:8000
npm run dev         # http://127.0.0.1:5174
```
Buka `http://127.0.0.1:8000` untuk UI.

## Autentikasi & Role
- Register + Login field: `username`, `password`, `password_confirmation`, `role` (`petugas_a` | `petugas_b`).
- Token Bearer dari Sanctum; rute API dilindungi `auth:sanctum`.
- Middleware role: `role:petugas_a` dan `role:petugas_b`.

## API Utama
- Public:
  - `POST /api/register` — buat user + login
  - `POST /api/login` — login user
- Protected:
  - `GET /api/me`, `POST /api/logout`
- Petugas A:
  - `GET /api/purchases`
  - `POST /api/purchases`
  - `PUT /api/purchases/{purchase}`
  - `DELETE /api/purchases/{purchase}`
- Petugas B:
  - `GET /api/validations/purchases` — daftar pending tanpa `qty_a`
  - `POST /api/validations/purchases/{purchase}/validate` — submit `qty_b`

## Logika Validasi
- Jika `qty_b === qty_a` → status `valid`.
- Jika berbeda → status `invalid`.
- Audit:
  - Pembelian: `created_by_user_id`
  - Validasi: `validated_by_user_id`, `validated_at`

## Frontend
- Halaman Login/Register (AuthContext + form).
- Petugas A: CRUD pembelian, status awal `pending`.
- Petugas B: daftar pending, modal input `qty_b`, update status otomatis.

## Lokasi Kode Penting
- Rute API: `routes/api.php:11-24`
- Auth Controller: `app/Http/Controllers/AuthController.php:11-53`
- Purchase Controller: `app/Http/Controllers/PurchaseController.php:10-86`
- Middleware Role: `app/Http/Middleware/RoleMiddleware.php:8-17`
- Model/Migrasi Purchase: `app/Models/Purchase.php:8-19`, `database/migrations/2025_11_22_000000_create_purchases_table.php:12-30`
- Entry React: `resources/js/app.jsx:1-11, 86-113, 274-284`
- AuthContext: `resources/js/auth/AuthContext.jsx:1-45`
- Komponen: `resources/js/components/*.jsx`
- Halaman: `resources/js/pages/*.jsx`

## Testing (Manual)
1. Register `petugas_a`, login, buat pembelian (status `pending`).
2. Logout; register `petugas_b`, login; validasi dengan `qty_b` sama/berbeda.
3. Pastikan Petugas B tidak bisa akses rute milik Petugas A (403) dan sebaliknya.

## Catatan
- Jalankan MySQL sebelum migrasi.
- Jika HMR tidak aktif, pastikan Vite pada `http://127.0.0.1:5174` dan lihat konsol browser.
