# Verifikasi preview: Velora School ERP (Management Digital)

Tanggal: 2026-12-13 (Asia/Jakarta).

Revisi source saat capture: `fa27f8dbacd39829326b6a0e8281b1fd0718e32a`.

## Hasil aktual

- GET `/login`: HTTP 200.
- Screenshot: [ui-preview.png](assets/ui-preview.png), viewport 1440 x 1000.
- Browser: Chromium headless melalui Playwright, konteks browser baru, tanpa sesi login tersimpan.
- Error JavaScript halaman yang tercatat: 0.
- Diagram: [stack-diagram.png](assets/stack-diagram.png), dirender dari HTML dengan Chromium pada skala 2.
- Versi dalam diagram berasal dari manifest repository, bukan klaim versi produksi.

## Lingkungan dan batas verifikasi

Kredensial dummy dan target database lokal dipakai untuk preview; tidak ada login, migrasi, seeder, atau akses database produksi pada sesi ini.

Request browser ke host eksternal diblokir selama capture. Font atau aset eksternal yang tidak tersedia dapat berbeda dari instalasi yang terhubung internet. Ini adalah smoke test halaman publik/login, bukan pengujian E2E, pembayaran, hak akses, isolasi tenant, atau seluruh fitur aplikasi.

Perubahan produk ini terbatas pada dokumentasi dan aset; source aplikasi tidak diubah.



Server preview yang dibuat sesi ini sudah dihentikan. File environment sementara dikembalikan ke kondisi sebelum capture.

## Status rilis

Screenshot yang berhasil tidak mengubah hasil QA, temuan keamanan, atau keputusan lisensi dari audit sebelumnya. Ketentuan komersial tetap `PENDING OWNER APPROVAL`; harga belum disetujui dan `marketing_approved: false`. Commit sesi ini hanya lokal pada branch `commercial`. Tidak ada push, deployment, atau ZIP baru.

## Bukti aset

Lihat [preview-verification.json](preview-verification.json) untuk route, dimensi, dan checksum aset; [ASSET-SOURCES.md](ASSET-SOURCES.md) memuat sumber logo diagram.
