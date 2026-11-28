// data.js — semua angka KasKeluarga.
// Satu tugas: memegang angka-angka nyata anggaran rumah tangga Indonesia
// beserta sumbernya, supaya views.js hanya merender, bukan menebak.
// Angka inti diverifikasi dari >=3 sumber independen (BPS/Susenas,
// GoodStats, Gaji.id, Fahum UMSU, IDN Research Institute, ARC Institute).
// Lihat halaman Sumber untuk daftar lengkap + tanggalnya.

export const META = {
  brand: "KasKeluarga",
  tagline: "Atur uang keluarga dengan angka nyata.",
  year: 2024,
  updated: "28 November 2026",
  currency: "Rp",
};

// Pengeluaran rata-rata, Susenas (BPS).
// Per kapita 2024: Rp1.500.556/bulan; makanan Rp751.789 (50,1%),
// bukan makanan Rp748.767 (49,9%). Rumah tangga 2024: Rp6.155.891/bulan
// (Susenas Maret 2015-2024). Rata-rata anggota rumah tangga 3,84 jiwa (2024).
export const NATIONAL = {
  perCapita2024: 1500556,
  foodPerCapita2024: 751789,
  nonFoodPerCapita2024: 748767,
  foodShare2024: 50.1,
  household2024: 6155891,
  householdSize2024: 3.84,
  // Pembaruan Susenas September 2025 (BPS): per kapita naik 2,59% nominal.
  perCapitaSep2025: 1584473,
  foodPerCapitaSep2025: 804430,
  nonFoodPerCapitaSep2025: 780042,
  foodShareSep2025: 50.77,
  inflationSep2025: 2.65,
};

// Rata-rata pengeluaran rumah tangga per bulan (Rp), Susenas Maret 2015-2024.
export const HOUSEHOLD_SERIES = [
  { year: 2015, value: 3673912 },
  { year: 2016, value: 3984868 },
  { year: 2017, value: 4348875 },
  { year: 2018, value: 4709280 },
  { year: 2019, value: 4841026 },
  { year: 2020, value: 5041095 },
  { year: 2021, value: 5019535 },
  { year: 2022, value: 5364917 },
  { year: 2023, value: 5939820 },
  { year: 2024, value: 6155891 },
];

// Pengeluaran per kapita per bulan menurut kelompok komoditas (Rp).
// Susenas Maret 2026 (BPS), dirilis Oktober 2026. Total per kapita
// Rp1.657.281: makanan Rp825.306, bukan makanan Rp831.974.
export const FOOD_ITEMS = [
  { name: "Makanan & minuman jadi", value: 277302 },
  { name: "Padi-padian (beras dkk.)", value: 92141 },
  { name: "Rokok & tembakau", value: 94180 },
  { name: "Ikan, udang, cumi, kerang", value: 63533 },
  { name: "Telur & susu", value: 44915 },
  { name: "Daging", value: 40352 },
  { name: "Umbi-umbian", value: 10266 },
];

export const NONFOOD_ITEMS = [
  { name: "Perumahan & fasilitas rumah tangga", value: 424251 },
  { name: "Aneka barang & jasa", value: 208038 },
  { name: "Pakaian, alas kaki, tutup kepala", value: 39908 },
];

// Pangsa makanan dari total pengeluaran menurut kuintil pengeluaran,
// Susenas September 2024 -> September 2025 (BPS). Kuintil 1 = 20% terbawah.
export const QUINTILE_FOOD_SHARE = [
  { quintile: "Kuintil 1 (terendah)", sep2024: 64.10, sep2025: 64.96 },
  { quintile: "Kuintil 2", sep2024: 61.44, sep2025: 61.47 },
  { quintile: "Kuintil 3", sep2024: 58.42, sep2025: 58.83 },
  { quintile: "Kuintil 4", sep2024: 54.73, sep2025: 55.34 },
  { quintile: "Rata-rata nasional", sep2024: 49.53, sep2025: 50.77 },
];

// Upah Minimum Provinsi 2025 (Rp/bulan), Permenaker No. 16/2024 (+6,5%).
// Diverifikasi silang: GoodStats, Gaji.id, Fahum UMSU, CPT Corporate.
// Tertinggi DKI Jakarta; terendah Jawa Tengah.
export const UMP_2025 = [
  { province: "DKI Jakarta", value: 5396761 },
  { province: "Papua", value: 4285848 },
  { province: "Papua Tengah", value: 4285848 },
  { province: "Papua Selatan", value: 4285850 },
  { province: "Papua Pegunungan", value: 4285848 },
  { province: "Bangka Belitung", value: 3876600 },
  { province: "Sulawesi Utara", value: 3775425 },
  { province: "Aceh", value: 3685616 },
  { province: "Sumatera Selatan", value: 3681570 },
  { province: "Sulawesi Selatan", value: 3657527 },
  { province: "Kepulauan Riau", value: 3623653 },
  { province: "Papua Barat", value: 3615000 },
  { province: "Papua Barat Daya", value: 3614000 },
  { province: "Kalimantan Utara", value: 3580160 },
  { province: "Kalimantan Timur", value: 3579313 },
  { province: "Riau", value: 3508775 },
  { province: "Kalimantan Selatan", value: 3496194 },
  { province: "Kalimantan Tengah", value: 3473621 },
  { province: "Maluku Utara", value: 3408000 },
  { province: "Jambi", value: 3234533 },
  { province: "Gorontalo", value: 3221731 },
  { province: "Maluku", value: 3141699 },
  { province: "Sulawesi Barat", value: 3104430 },
  { province: "Sulawesi Tenggara", value: 3073551 },
  { province: "Bali", value: 2996560 },
  { province: "Sumatera Barat", value: 2994193 },
  { province: "Sumatera Utara", value: 2992599 },
  { province: "Sulawesi Tengah", value: 2914583 },
  { province: "Banten", value: 2905119 },
  { province: "Lampung", value: 2893069 },
  { province: "Kalimantan Barat", value: 2878286 },
  { province: "Bengkulu", value: 2670039 },
  { province: "Nusa Tenggara Barat", value: 2602931 },
  { province: "Nusa Tenggara Timur", value: 2328969 },
  { province: "Jawa Timur", value: 2305985 },
  { province: "DI Yogyakarta", value: 2264080 },
  { province: "Jawa Barat", value: 2191232 },
  { province: "Jawa Tengah", value: 2169349 },
];

// Aturan alokasi 50/30/20 (kebutuhan / keinginan / tabungan) sebagai
// patokan perencanaan, bukan angka BPS. Dipakai kalkulator.
export const RULE_503020 = [
  { name: "Kebutuhan", share: 50, desc: "Makan, rumah, transport, tagihan, kesehatan, pendidikan." },
  { name: "Keinginan", share: 30, desc: "Hiburan, makan di luar, langganan, jalan-jalan." },
  { name: "Tabungan & dana darurat", share: 20, desc: "Tabungan, investasi, dana darurat, lunasi utang." },
];

// Daftar sumber (ditampilkan di halaman Sumber).
export const SOURCES = [
  {
    name: "BPS — Pengeluaran untuk Konsumsi Penduduk Indonesia, September 2024",
    what: "Pengeluaran per kapita, pangsa makanan/bukan makanan, per provinsi.",
    url: "https://www.bps.go.id/id/publication/2025/09/26/",
  },
  {
    name: "BPS — Indikator Kesejahteraan Rakyat 2024",
    what: "Pengeluaran per kapita makanan Rp751.789 (50,10%) dan bukan makanan Rp748.767 (49,90%) tahun 2024.",
    url: "https://www.bps.go.id/id/publication/2024/11/29/",
  },
  {
    name: "BPS — Ringkasan Eksekutif Pengeluaran dan Konsumsi Penduduk Indonesia September 2024",
    what: "Ringkasan pola konsumsi, tema pulsa dan internet.",
    url: "https://www.bps.go.id/",
  },
  {
    name: "BPS — Susenas Maret 2015–2024 (Statistik Perumahan)",
    what: "Rata-rata pengeluaran rumah tangga per bulan 2015 (Rp3.673.912) s.d. 2024 (Rp6.155.891).",
    url: "https://www.bps.go.id/",
  },
  {
    name: "BPS — Pengeluaran untuk Konsumsi Penduduk Indonesia Maret 2026",
    what: "Per kapita Rp1.657.281/bulan; rincian komoditas makanan dan bukan makanan.",
    url: "https://www.bps.go.id/",
  },
  {
    name: "Permenaker No. 16 Tahun 2024 tentang Penetapan Upah Minimum 2025",
    what: "Kenaikan UMP 2025 rata-rata 6,5% di 38 provinsi.",
    url: "https://www.kemnaker.go.id/",
  },
  {
    name: "GoodStats — Besaran UMP Terbaru di 38 Provinsi Indonesia 2025",
    what: "Daftar UMP 2025 per provinsi, tertinggi Jakarta Rp5.396.761, terendah Jawa Tengah Rp2.169.349.",
    url: "https://goodstats.id/article/mulai-berlaku-pada-2025-simak-besaran-ump-terbaru-di-38-provinsi-indonesia-8ImWT",
  },
  {
    name: "Gaji.id — Daftar Lengkap UMP Terbaru 2025",
    what: "Daftar UMP 2025 per provinsi (verifikasi silang).",
    url: "https://www.gaji.id/2024/12/10/daftar-lengkap-ump-terbaru-2025/",
  },
  {
    name: "Fahum UMSU — Besaran UMP 2025 di 38 Provinsi Indonesia",
    what: "Daftar UMP 2025 per provinsi (verifikasi silang).",
    url: "https://fahum.umsu.ac.id/info/lengkap-besaran-ump-2025-di-38-provinsi-indonesia-prediksi-ump-2026/",
  },
  {
    name: "IDN Research Institute — Indonesian Consumers Economizing (Susenas & IMF 2025)",
    what: "Per kapita September 2025 Rp1.584.473; pangsa makanan per kuintil 2024–2025.",
    url: "https://www.idnresearchinstitute.com/english/postponed-downsized-traded-down-indonesian-consumers-economizing-00-314l1-q34ytk/amp",
  },
  {
    name: "ARC Institute — Indonesia's Health Landscape, Ch. 2 (Susenas 1994–2024)",
    what: "Pengeluaran per kapita Rp1.500.556 (2024); ukuran rumah tangga 3,84 jiwa; pangsa makanan 50,1%.",
    url: "https://arcinstitute.or.id/flagships/hss-fl-02/read/chapter-2/",
  },
];

export function rupiah(n) {
  return "Rp" + Math.round(n).toLocaleString("id-ID");
}

export function pct(n, digits = 1) {
  return n.toFixed(digits).replace(".", ",") + "%";
}
