[![KasKeluarga — Best Household Budget Site](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Hoppererin/best-household-budget-site-v1/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Hoppererin/best-household-budget-site-v1/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# KasKeluarga — Anggaran Rumah Tangga Indonesia

Situs anggaran rumah tangga Indonesia dengan angka nyata: pengeluaran Susenas (BPS), kalkulator anggaran 50/30/20, rincian kategori belanja, tren 2015–2024, dan UMP 2025 di 38 provinsi. Statis, bekerja offline, tampil di desktop dan telepon.

## Angka kunci

- **Rp6.155.891/bulan** — rata-rata pengeluaran rumah tangga, Susenas Maret 2024
- **Rp1.500.556/bulan** — pengeluaran per kapita 2024; makanan 50,1% (Rp751.789), bukan makanan 49,9% (Rp748.767)
- **Rp5.396.761** — UMP 2025 tertinggi (DKI Jakarta); terendah Jawa Tengah Rp2.169.349
- **Pembaruan Sep 2025:** per kapita Rp1.584.473 (+2,59% nominal)

## Halaman

- `#/` — Ringkasan: angka kunci, pembagian makanan/bukan makanan, UMP tertinggi
- `#/kalkulator` — Kalkulator 50/30/20: penghasilan, jumlah anggota keluarga, banding UMP provinsi, target dana darurat
- `#/kategori` — Rincian komoditas makanan & bukan makanan (saring + urutkan), pangsa makanan per kuintil
- `#/tren` — Pengeluaran rumah tangga 2015–2024 (grafik + tabel)
- `#/upah` — UMP 2025, 38 provinsi (cari + urutkan)
- `#/sumber` — Daftar sumber dan metodologi verifikasi

## Menjalankan

```sh
node serve.ts        # http://localhost:8080
```

## Menyerahkan (dossier)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Situs independen, bukan situs resmi BPS atau pemerintah. Bukan nasihat keuangan.
