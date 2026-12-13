<p align="center">
  <img src="docs/assets/velora-logo.jpg" alt="Velora ID" width="180" />
</p>

[Bahasa Indonesia](README.md) | [English](README.en.md)

# Velora School Management

## Ringkasan

Mengelola administrasi, akademik, keuangan, dan data sekolah.

Velora ID, Your Digital Solution Partner. Bandung, Indonesia.

## Fitur

- Dashboard, data siswa, penerimaan, dan kelas

- Akademik, absensi, penilaian, dan rapor

- SPP/infaq, tabungan, jurnal, dan laporan keuangan

- Kepegawaian, inventaris, dan pengaturan lembaga

## Tampilan aplikasi

Screenshot berikut berasal dari aplikasi berjalan dengan data demo lokal atau konten contoh bawaan repo. Gambar ini tidak membuktikan integrasi pembayaran, pesan, AI, atau layanan produksi telah diuji.

### Dashboard / beranda

![Velora School Management: Dashboard / beranda](docs/assets/overview.png)

### Fitur utama

![Velora School Management: Fitur utama](docs/assets/feature-main.png)

### Hasil / pengelolaan data

![Velora School Management: Hasil / pengelolaan data](docs/assets/feature-result.png)

[Catatan verifikasi](docs/VERIFICATION.md) · [Sumber aset](docs/ASSET-SOURCES.md)

## Tech stack

![Velora School Management: stack](docs/assets/stack-diagram.png)

| Komponen | Versi/rentang manifest |
|---|---|
| `next` | `^15.5.20` |
| `react` | `^19.0.0` |
| `typescript` | `^5.7.2` |
| `tailwindcss` | `^4.0.0` |
| `drizzle-orm` | `^0.45.2` |
| `pg` | `^8.20.0` |

## Persyaratan sistem

Gunakan Node.js dan package manager yang kompatibel dengan package.json serta lockfile. Lingkungan preview lokal memakai Node.js 26.15.0; kegagalan dependency tetap dicatat, bukan dianggap jaminan kompatibilitas.

- Persyaratan engine pada manifest: `node: >=22`.

- Database development/testing terpisah dan penyimpanan lokal; konfigurasi layanan eksternal hanya untuk fitur yang dipakai.

## Instalasi

```bash
npm ci
cp .env.example .env
```

## Environment

Tinjau seluruh .env.example sebelum menjalankan aplikasi. Jangan simpan kredensial di Git dan gunakan database pengujian khusus. Pengaturan utama mencakup:

- `DATABASE_URL`

- `JWT_SECRET`

- `NEXT_PUBLIC_APP_NAME`

- `ROOT_DOMAIN`

- `ALLOW_SEED`

Pengaturan storage, pesan, pembayaran, dan AI opsional tersedia pada template. Aktifkan hanya integrasi yang dibutuhkan deployment.

## Setup database

Migrasi tersedia di drizzle/. Pada sandbox, migrasi historis perlu diselaraskan dengan schema aktif sebelum akun tenant dan data demo dapat digunakan. Jangan menerapkan db:push ke database berisi data tanpa meninjau perubahan.

```bash
npm run db:migrate
```

Buat pengguna demo melalui alur pendaftaran/seeder/provisioning yang tersedia dan periksa perannya. Jangan memakai data produksi untuk screenshot atau menjalankan reset/fresh seeder pada database produksi berisi data.

## Menjalankan aplikasi

```bash
npm run dev
```

Gunakan alamat lokal yang dicetak server development. Login dengan akun yang dibuat di lingkungan uji untuk membuka halaman yang dilindungi.

## Testing dan verifikasi

```bash
npm run type-check
npm run lint
npm run build
```

Perintah di atas adalah pemeriksaan yang tersedia, bukan klaim bahwa semuanya lulus. Gunakan database pengujian terisolasi. Hasil preview aktual, blocker runtime, dan pemeriksaan yang dijalankan pada sesi ini dicatat dalam dokumen verifikasi.

## Deployment

Build aplikasi dan gunakan adapter/konfigurasi deployment yang tersedia di repositori. Atur environment pada hosting, lindungi secret, aktifkan HTTPS, serta uji autentikasi, akses data, dan integrasi di staging sebelum produksi.

Produk ini tetap dalam scope dokumentasi pada pekerjaan ini. Source aplikasi tidak diubah untuk mendapatkan screenshot.

## Troubleshooting

- Driver database tidak ditemukan: cocokkan ekstensi/driver dengan konfigurasi koneksi dan lingkungan testing.

- Tabel/kolom tidak ditemukan: periksa kesesuaian migrasi dengan schema aktif pada database demo kosong.

- Login tampil tetapi dashboard gagal: periksa akun, peran, sesi, konfigurasi tenant, dan akses database.

- Gambar atau CSS tidak termuat: periksa build, public/storage, sumber aset, dan konektivitas CDN.

## Lisensi dan atribusi

[COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md) memuat ketentuan komersial draft dengan status PENDING OWNER APPROVAL. Pertahankan lisensi open-source yang berlaku dan atribusi dalam [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Kredit penulis/kontributor yang dipertahankan dari README sebelumnya: Mahin Utsman Nawawi, S.H..

Nama produk dan logo pihak ketiga tetap milik pemegangnya. Harga komersial dan persetujuan marketing masih tertunda; dokumentasi ini bukan sertifikasi hukum atau keamanan.

## Dukungan

Velora ID, Bandung, Indonesia.

- Website: https://ve-lora.my.id

- GitHub: https://github.com/velora-1d

- WhatsApp: https://wa.me/6285117776596

- Email: velora648@gmail.com
