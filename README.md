# API Dzikir Pagi dan Petang

API ini membaca data dari `Dzikir Pagi & Petang.json`.

## Endpoint

- `GET /api/dzikir` — semua dzikir
- `GET /api/dzikir?waktu=pagi` — dzikir pagi
- `GET /api/dzikir?waktu=petang` — dzikir petang

Respons sukses memiliki bentuk `{ "meta": {...}, "data": [...] }`. Parameter
`waktu` yang bukan `pagi` atau `petang` menghasilkan status `400`.

## Menjalankan lokal

Pasang Vercel CLI jika belum ada, lalu dari root repository jalankan:

```sh
vercel dev
```

Server lokal biasanya tersedia di `http://localhost:3000`.

## Deploy ke Vercel

Impor repository ke Vercel dan biarkan **Root Directory** di root repository.
Pilih preset **Other** jika Vercel meminta framework. Vercel akan menemukan
function di folder `api` dan menyediakan URL `/api/dzikir`.
