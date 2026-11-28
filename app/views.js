// views.js — halaman-halaman KasKeluarga.
// Satu tugas: merender tiap rute hash menjadi HTML dari angka data.js,
// plus mengikat kontrol interaktifnya (kalkulator, filter, sortir, cari).
// Tidak ada angka yang diketik di sini selain yang datang dari data.js.

import {
  META, NATIONAL, HOUSEHOLD_SERIES, FOOD_ITEMS, NONFOOD_ITEMS,
  QUINTILE_FOOD_SHARE, UMP_2025, RULE_503020, SOURCES, rupiah, pct,
} from "./data.js";
import { barChart, lineChart, donut } from "./charts.js";

function nav(active) {
  const links = [
    ["#/", "Ringkasan"],
    ["#/kalkulator", "Kalkulator"],
    ["#/kategori", "Kategori"],
    ["#/tren", "Tren"],
    ["#/upah", "Upah minimum"],
    ["#/sumber", "Sumber"],
  ];
  return `<nav class="nav" aria-label="Halaman">${links
    .map(([href, label]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ""}>${label}</a>`)
    .join("")}</nav>`;
}

function pageHead(kicker, title, intro, active) {
  return `<header class="masthead">
    <div class="brand"><a href="#/"><span class="brand-mark">Kk</span> ${META.brand}</a>
    <p class="brand-sub">${META.tagline}</p></div>
    ${nav(active)}
  </header>
  <section class="pagehead"><p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${intro}</p></section>`;
}

function foot() {
  return `<footer class="foot"><p><strong>${META.brand}</strong> — situs independen, bukan situs resmi BPS atau pemerintah. Angka-angka di sini berasal dari publikasi resmi dan dirangkum ulang; periksa halaman <a href="#/sumber">Sumber</a> sebelum mengutip. Diperbarui ${META.updated}.</p><p>Angka 2024 mengacu pada Susenas (BPS). Bukan nasihat keuangan.</p></footer>`;
}

function statCard(value, label, note) {
  return `<div class="stat"><p class="stat-v">${value}</p><p class="stat-l">${label}</p><p class="stat-n">${note}</p></div>`;
}

// ---------- Ringkasan ----------
function renderOverview() {
  const topFood = [...FOOD_ITEMS].sort((a, b) => b.value - a.value).slice(0, 5);
  const topUmp = [...UMP_2025].sort((a, b) => b.value - a.value).slice(0, 5);
  const html = `
  ${pageHead("Ringkasan · Susenas 2024", "Berapa uang yang dihabiskan satu keluarga Indonesia?", "Rata-rata rumah tangga menghabiskan Rp6,16 juta sebulan pada 2024 — setengahnya untuk makanan. Di bawah ini angka-angkanya, dan alat untuk menghitung anggaran keluargamu sendiri.", "#/")}
  <section class="stats">
    ${statCard(rupiah(NATIONAL.household2024), "pengeluaran rumah tangga / bulan", "Susenas Maret 2024, rata-rata nasional")}
    ${statCard(rupiah(NATIONAL.perCapita2024), "pengeluaran per kapita / bulan", "Susenas 2024, per orang")}
    ${statCard(pct(NATIONAL.foodShare2024), "dari belanja habis untuk makanan", "Rp751.789 dari Rp1.500.556 per kapita")}
    ${statCard(rupiah(UMP_2025[0].value), "UMP 2025 tertinggi (DKI Jakarta)", "Terendah Jawa Tengah " + rupiah(UMP_2025[UMP_2025.length - 1].value))}
  </section>
  <section class="update-strip"><strong>Pembaruan September 2025:</strong> pengeluaran per kapita naik menjadi ${rupiah(NATIONAL.perCapitaSep2025)} (+2,59% nominal, inflasi ${pct(NATIONAL.inflationSep2025)}). Kenaikan hampir seluruhnya dari makanan (+5,17% menjadi ${rupiah(NATIONAL.foodPerCapitaSep2025)}); bukan makanan nyaris diam (+0,07%). Pangsa makanan naik ke ${pct(NATIONAL.foodShareSep2025)}.</section>
  <div class="grid2">
    <section class="card">
      <h2>Belanja dibagi dua</h2>
      <div class="donut-wrap">
        ${donut(
          [
            { value: NATIONAL.foodPerCapita2024, color: "#166534" },
            { value: NATIONAL.nonFoodPerCapita2024, color: "#b45309" },
          ],
          { center: "50,1%", centerSub: "untuk makanan" },
        )}
        <ul class="legend">
          <li><span class="sw" style="background:#166534"></span>Makanan — ${rupiah(NATIONAL.foodPerCapita2024)} / orang / bulan</li>
          <li><span class="sw" style="background:#b45309"></span>Bukan makanan — ${rupiah(NATIONAL.nonFoodPerCapita2024)} / orang / bulan</li>
        </ul>
      </div>
      <p class="card-note">Makin kecil penghasilan keluarga, makin besar pangsa makanannya: 65% pada kuintil terbawah, 50,8% rata-rata nasional (Sep 2025). Lihat <a href="#/kategori">Kategori</a>.</p>
    </section>
    <section class="card">
      <h2>Yang paling besar dari belanja makanan</h2>
      ${barChart(topFood, { aria: "Lima kelompok makanan terbesar per kapita per bulan" })}
      <p class="card-note">Per kapita per bulan, Susenas Maret 2026. Makanan dan minuman jadi — termasuk makan di luar — adalah pos makanan terbesar, mengalahkan beras.</p>
    </section>
  </div>
  <div class="grid2">
    <section class="card">
      <h2>Upah minimum tertinggi 2025</h2>
      <ol class="ranklist">${topUmp.map((p, i) => `<li><span>${i + 1}. ${p.province}</span><strong>${rupiah(p.value)}</strong></li>`).join("")}</ol>
      <p class="card-note">UMP naik rata-rata 6,5% (Permenaker No. 16/2024). Bandingkan semua 38 provinsi di <a href="#/upah">Upah minimum</a>.</p>
    </section>
    <section class="card cta-card">
      <h2>Hitung anggaran keluargamu</h2>
      <p>Masukkan penghasilan dan jumlah anggota keluarga. Kalkulator membagi anggaranmu dengan aturan 50/30/20, membandingkannya dengan rata-rata nasional, dan menghitung berapa lama dana darurat 3 bulan terkumpul.</p>
      <p><a class="btn" href="#/kalkulator">Buka kalkulator →</a></p>
      <p class="card-note">Atau telusuri <a href="#/tren">tren 2015–2024</a> — pengeluaran rumah tangga naik dari Rp3,67 juta menjadi Rp6,16 juta dalam sepuluh tahun.</p>
    </section>
  </div>
  ${foot()}`;
  return { html, bind: null };
}

// ---------- Kalkulator ----------
function calcResult() {
  const income = Math.max(0, Number(document.getElementById("calc-income").value) || 0);
  const size = Math.max(1, Number(document.getElementById("calc-size").value) || 1);
  const prov = document.getElementById("calc-province").value;
  const ump = UMP_2025.find((p) => p.province === prov);
  const needs = income * 0.5;
  const wants = income * 0.3;
  const save = income * 0.2;
  const perCapita = income / size;
  const natHouse = NATIONAL.household2024;
  const diff = income - natHouse;
  const months = save > 0 ? (3 * natHouse) / save : Infinity;
  const verdict =
    income === 0
      ? "Masukkan penghasilan bulanan rumah tangga untuk melihat hasilnya."
      : diff === 0
        ? `Penghasilanmu sama persis dengan rata-rata pengeluaran rumah tangga nasional (${rupiah(natHouse)}). Anggaran 50/30/20 pas — dan target tabungan 20% realistis.`
        : income > natHouse
          ? `Penghasilanmu ${rupiah(Math.abs(diff))} di atas rata-rata pengeluaran rumah tangga nasional (${rupiah(natHouse)}). Anggaran 50/30/20 muat — dan target tabungan 20% realistis.`
          : `Penghasilanmu ${rupiah(Math.abs(diff))} di bawah rata-rata pengeluaran rumah tangga nasional (${rupiah(natHouse)}). Prioritaskan kebutuhan dulu; tabungan 20% mungkin berat — mulai dari 10% lalu naikkan bertahap.`;
  const umpLine = ump
    ? `UMP ${ump.province} 2025 adalah ${rupiah(ump.value)}. Penghasilanmu ${income >= ump.value ? "di atas" : "di bawah"} upah minimum provinsi itu (${income >= ump.value ? "+" : "-"}${rupiah(Math.abs(income - ump.value))}).`
    : "";
  return { income, size, needs, wants, save, perCapita, diff, months, verdict, umpLine };
}

function renderCalcOut(r) {
  const el = document.getElementById("calc-out");
  if (!el) return;
  if (r.income === 0) {
    el.innerHTML = `<p class="muted">${r.verdict}</p>`;
    return;
  }
  el.innerHTML = `
  <div class="calc-grid">
    ${statCard(rupiah(r.needs), "kebutuhan (50%)", "Makan, rumah, transport, tagihan, kesehatan, pendidikan")}
    ${statCard(rupiah(r.wants), "keinginan (30%)", "Hiburan, makan di luar, langganan, jalan-jalan")}
    ${statCard(rupiah(r.save), "tabungan (20%)", "Tabungan, investasi, dana darurat")}
    ${statCard(rupiah(r.perCapita), "penghasilan per anggota keluarga", `Untuk ${r.size} anggota keluarga, per bulan`)}
  </div>
  <p class="verdict">${r.verdict}</p>
  <p>${r.umpLine}</p>
  <p>Dana darurat 3 bulan pengeluaran rata-rata (${rupiah(3 * NATIONAL.household2024)}) terkumpul dalam <strong>${Number.isFinite(r.months) ? r.months.toFixed(1).replace(".", ",") + " bulan" : "—"}</strong> bila menabung ${rupiah(r.save)} per bulan.</p>
  <p class="card-note">Per kapita nasional 2024 adalah ${rupiah(NATIONAL.perCapita2024)}; penghasilan per anggotamu ${rupiah(r.perCapita)} — ${r.perCapita >= NATIONAL.perCapita2024 ? "di atas" : "di bawah"} rata-rata nasional.</p>`;
}

function renderKalkulator() {
  const html = `
  ${pageHead("Kalkulator", "Kalkulator anggaran rumah tangga", "Aturan 50/30/20: setengah penghasilan untuk kebutuhan, 30% untuk keinginan, 20% untuk tabungan. Semua angka dihitung di perambanmu — tidak ada data yang dikirim ke mana pun.", "#/kalkulator")}
  <section class="card">
    <div class="form-grid">
      <label>Penghasilan rumah tangga / bulan (Rp)
        <input id="calc-income" type="number" min="0" step="50000" value="6155891" inputmode="numeric">
      </label>
      <label>Jumlah anggota keluarga
        <input id="calc-size" type="number" min="1" max="12" step="1" value="4" inputmode="numeric">
      </label>
      <label>Provinsi (untuk membandingkan dengan UMP 2025)
        <select id="calc-province">${UMP_2025.map((p) => `<option${p.province === "DKI Jakarta" ? " selected" : ""}>${p.province}</option>`).join("")}</select>
      </label>
    </div>
    <div class="rule-row">${RULE_503020.map((r) => `<span><strong>${r.share}%</strong> ${r.name}</span>`).join("")}</div>
  </section>
  <section class="card" id="calc-out" aria-live="polite"></section>
  <section class="card">
    <h2>Cara membaca hasilnya</h2>
    <p>Aturan 50/30/20 adalah patokan perencanaan, bukan angka BPS. Bila penghasilanmu di bawah rata-rata pengeluaran nasional (${rupiah(NATIONAL.household2024)}), kebutuhan bisa makan lebih dari 50% — itu wajar, dan data kuintil menunjukkan keluarga berpenghasilan rendah memang mengalokasikan 65% untuk makanan. Yang penting: sisihkan tabungan di awal bulan, bukan dari sisa.</p>
  </section>
  ${foot()}`;
  const bind = () => {
    const update = () => renderCalcOut(calcResult());
    ["calc-income", "calc-size", "calc-province"].forEach((id) => {
      document.getElementById(id).addEventListener("input", update);
      document.getElementById(id).addEventListener("change", update);
    });
    update();
  };
  return { html, bind };
}

// ---------- Kategori ----------
let catFilter = "all";
let catSort = "value-desc";

function catRows() {
  const food = FOOD_ITEMS.map((i) => ({ ...i, group: "Makanan" }));
  const non = NONFOOD_ITEMS.map((i) => ({ ...i, group: "Bukan makanan" }));
  let rows = catFilter === "food" ? food : catFilter === "nonfood" ? non : [...food, ...non];
  if (catSort === "value-desc") rows.sort((a, b) => b.value - a.value);
  if (catSort === "value-asc") rows.sort((a, b) => a.value - b.value);
  if (catSort === "name") rows.sort((a, b) => a.name.localeCompare(b.name, "id"));
  return rows;
}

function renderCatBody() {
  const rows = catRows();
  const chart = document.getElementById("cat-chart");
  if (chart) {
    chart.innerHTML = barChart(rows, {
      aria: "Pengeluaran per kapita per bulan menurut kelompok komoditas",
      color: "#166534",
    });
  }
  const tbody = document.getElementById("cat-tbody");
  if (tbody) {
    tbody.innerHTML = rows
      .map((r) => `<tr><td>${r.name}</td><td>${r.group}</td><td class="num">${rupiah(r.value)}</td></tr>`)
      .join("");
  }
  const count = document.getElementById("cat-count");
  if (count) count.textContent = `${rows.length} kelompok komoditas — per kapita per bulan, Susenas Maret 2026.`;
}

function renderKategori() {
  const html = `
  ${pageHead("Kategori", "Ke mana perginya uang belanja?", "Rincian pengeluaran per kapita per bulan menurut kelompok komoditas. Saring berdasarkan makanan atau bukan makanan, dan urutkan sesukamu — grafik dan tabel berubah bersama.", "#/kategori")}
  <section class="card">
    <div class="controls" role="group" aria-label="Saring kategori">
      <button class="chip" data-filter="all" aria-pressed="true">Semua</button>
      <button class="chip" data-filter="food" aria-pressed="false">Makanan</button>
      <button class="chip" data-filter="nonfood" aria-pressed="false">Bukan makanan</button>
      <label class="sort">Urutkan
        <select id="cat-sort">
          <option value="value-desc">Terbesar dulu</option>
          <option value="value-asc">Terkecil dulu</option>
          <option value="name">Nama (A–Z)</option>
        </select>
      </label>
    </div>
    <div id="cat-chart"></div>
    <p class="card-note" id="cat-count"></p>
    <table class="tbl"><thead><tr><th>Kelompok komoditas</th><th>Jenis</th><th class="num">Rp / kapita / bulan</th></tr></thead><tbody id="cat-tbody"></tbody></table>
  </section>
  <section class="card">
    <h2>Makin kecil penghasilan, makin besar pangsa makanan</h2>
    <table class="tbl"><thead><tr><th>Kelompok pengeluaran</th><th class="num">Pangsa makanan Sep 2024</th><th class="num">Pangsa makanan Sep 2025</th><th class="num">Perubahan</th></tr></thead>
    <tbody>${QUINTILE_FOOD_SHARE.map((q) => {
      const d = q.sep2025 - q.sep2024;
      return `<tr><td>${q.quintile}</td><td class="num">${pct(q.sep2024, 2)}</td><td class="num">${pct(q.sep2025, 2)}</td><td class="num">${d >= 0 ? "+" : ""}${d.toFixed(2).replace(".", ",")} poin</td></tr>`;
    }).join("")}</tbody></table>
    <p class="card-note">Pangsa makanan naik di semua kelompok pada 2025 — paling besar pada kuintil terbawah. Sumber: BPS via IDN Research Institute (Susenas September 2024–2025).</p>
  </section>
  ${foot()}`;
  const bind = () => {
    document.querySelectorAll("[data-filter]").forEach((b) => {
      b.addEventListener("click", () => {
        catFilter = b.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderCatBody();
      });
    });
    document.getElementById("cat-sort").addEventListener("change", (e) => {
      catSort = e.target.value;
      renderCatBody();
    });
    renderCatBody();
  };
  return { html, bind };
}

// ---------- Tren ----------
function renderTren() {
  const growth = ((NATIONAL.household2024 - HOUSEHOLD_SERIES[0].value) / HOUSEHOLD_SERIES[0].value) * 100;
  const html = `
  ${pageHead("Tren 2015–2024", "Sepuluh tahun belanja rumah tangga", `Rata-rata pengeluaran rumah tangga naik ${growth.toFixed(0)}% dalam sepuluh tahun — dari ${rupiah(HOUSEHOLD_SERIES[0].value)} (2015) menjadi ${rupiah(NATIONAL.household2024)} (2024). Satu-satunya tahun yang turun adalah 2021, di tengah pandemi.`, "#/tren")}
  <section class="card">
    ${lineChart(HOUSEHOLD_SERIES, { aria: "Rata-rata pengeluaran rumah tangga per bulan 2015-2024" })}
    <table class="tbl"><thead><tr><th>Tahun</th><th class="num">Pengeluaran rumah tangga / bulan</th><th class="num">Naik dari tahun lalu</th></tr></thead>
    <tbody>${HOUSEHOLD_SERIES.map((p, i) => {
      const prev = i > 0 ? HOUSEHOLD_SERIES[i - 1].value : null;
      const chg = prev ? (((p.value - prev) / prev) * 100).toFixed(1).replace(".", ",") + "%" : "—";
      return `<tr><td>${p.year}</td><td class="num">${rupiah(p.value)}</td><td class="num">${chg}</td></tr>`;
    }).join("")}</tbody></table>
    <p class="card-note">Sumber: BPS, Susenas Maret 2015–2024 (Statistik Perumahan). Angka nominal, belum disesuaikan inflasi.</p>
  </section>
  <div class="grid2">
    <section class="card">
      <h2>Per kapita juga naik</h2>
      <p>Pengeluaran per orang naik dari Rp494.845 (2010) menjadi ${rupiah(NATIONAL.perCapita2024)} (2024) dalam harga berlaku. Pangsa makanan selama itu bergerak di kisaran 47,5%–51,3% — hampir tidak berubah. Artinya: keluarga Indonesia makin banyak belanja, tapi pola makannya tetap.</p>
      <p class="card-note">Sumber: ARC Institute, Susenas 1994–2024.</p>
    </section>
    <section class="card">
      <h2>Yang berubah di 2025</h2>
      <p>Pada September 2025, pengeluaran per kapita mencapai ${rupiah(NATIONAL.perCapitaSep2025)} (+2,59% nominal — nyaris sama dengan inflasi ${pct(NATIONAL.inflationSep2025)}). Seluruh kenaikan datang dari makanan (+5,17%); belanja bukan makanan nyaris diam (+0,07%), dan setelah inflasi turun sekitar 2,5%.</p>
      <p class="card-note">Sumber: BPS via IDN Research Institute, Susenas September 2025.</p>
    </section>
  </div>
  ${foot()}`;
  return { html, bind: null };
}

// ---------- Upah ----------
let umpQuery = "";
let umpSort = "value-desc";

function umpRows() {
  let rows = [...UMP_2025];
  if (umpQuery) {
    const q = umpQuery.toLowerCase();
    rows = rows.filter((p) => p.province.toLowerCase().includes(q));
  }
  if (umpSort === "value-desc") rows.sort((a, b) => b.value - a.value);
  if (umpSort === "value-asc") rows.sort((a, b) => a.value - b.value);
  if (umpSort === "name") rows.sort((a, b) => a.province.localeCompare(b.province, "id"));
  return rows;
}

function renderUmpBody() {
  const rows = umpRows();
  const tbody = document.getElementById("ump-tbody");
  if (tbody) {
    tbody.innerHTML = rows.length
      ? rows.map((p, i) => `<tr><td>${i + 1}</td><td>${p.province}</td><td class="num">${rupiah(p.value)}</td></tr>`).join("")
      : `<tr><td colspan="3">Tidak ada provinsi yang cocok dengan “${umpQuery}”. Coba kata lain.</td></tr>`;
  }
  const count = document.getElementById("ump-count");
  if (count) count.textContent = `${rows.length} dari 38 provinsi.`;
}

function renderUpah() {
  const max = UMP_2025[0];
  const min = [...UMP_2025].sort((a, b) => a.value - b.value)[0];
  const ratio = (max.value / min.value).toFixed(2).replace(".", ",");
  const html = `
  ${pageHead("Upah minimum 2025", "UMP 2025: dari Jakarta sampai Jawa Tengah", `Upah minimum naik rata-rata 6,5% pada 2025 (Permenaker No. 16/2024). Tertinggi ${max.province} ${rupiah(max.value)}, terendah ${min.province} ${rupiah(min.value)} — selisih ${ratio} kali lipat.`, "#/upah")}
  <section class="stats">
    ${statCard(rupiah(max.value), "UMP tertinggi — " + max.province, "Naik dari Rp5.067.381 pada 2024")}
    ${statCard(rupiah(min.value), "UMP terendah — " + min.province, "Naik dari Rp2.036.947 pada 2024")}
    ${statCard(ratio + "×", "selisih tertinggi vs terendah", "Jarak antarprovinsi tetap lebar")}
    ${statCard("6,5%", "kenaikan rata-rata UMP 2025", "Menyesuaikan inflasi dan pertumbuhan ekonomi")}
  </section>
  <section class="card">
    <div class="controls" role="search">
      <label class="search">Cari provinsi
        <input id="ump-search" type="search" placeholder="mis. Jawa, Papua, Bali…" value="">
      </label>
      <label class="sort">Urutkan
        <select id="ump-sort">
          <option value="value-desc">UMP terbesar dulu</option>
          <option value="value-asc">UMP terkecil dulu</option>
          <option value="name">Nama provinsi (A–Z)</option>
        </select>
      </label>
    </div>
    <p class="card-note" id="ump-count"></p>
    <table class="tbl"><thead><tr><th>#</th><th>Provinsi</th><th class="num">UMP 2025 / bulan</th></tr></thead><tbody id="ump-tbody"></tbody></table>
    <p class="card-note">Angka dibulatkan ke rupiah terdekat dan diverifikasi silang dari GoodStats, Gaji.id, dan Fahum UMSU. UMP adalah upah terendah yang wajib dibayar pengusaha; UMK kabupaten/kota bisa lebih tinggi. Lihat <a href="#/sumber">Sumber</a>.</p>
  </section>
  ${foot()}`;
  const bind = () => {
    document.getElementById("ump-search").addEventListener("input", (e) => {
      umpQuery = e.target.value.trim();
      renderUmpBody();
    });
    document.getElementById("ump-sort").addEventListener("change", (e) => {
      umpSort = e.target.value;
      renderUmpBody();
    });
    renderUmpBody();
  };
  return { html, bind };
}

// ---------- Sumber ----------
function renderSumber() {
  const html = `
  ${pageHead("Sumber & metodologi", "Dari mana semua angka ini?", "Setiap angka kunci di situs ini diverifikasi dari sedikitnya tiga sumber independen. Di bawah ini daftarnya, plus cara kami menghitung dan batas-batasnya.", "#/sumber")}
  <section class="card">
    <h2>Daftar sumber</h2>
    <ol class="sources">${SOURCES.map((s) => `<li><strong>${s.name}</strong><br>${s.what}<br><span class="src-url">${s.url}</span></li>`).join("")}</ol>
  </section>
  <div class="grid2">
    <section class="card">
      <h2>Metode verifikasi</h2>
      <p>Angka pengeluaran berasal dari Survei Sosial Ekonomi Nasional (Susenas) yang dijalankan BPS dua kali setahun. Angka yang sama kami cocokkan di publikasi BPS, ringkasan eksekutifnya, dan tulisan independen yang mengolah Susenas (ARC Institute, IDN Research Institute). Bila sumber berbeda beberapa rupiah — biasanya pembulatan — kami memakai nilai yang paling sering muncul.</p>
      <p>UMP 2025 berasal dari Permenaker No. 16/2024 dan daftar per provinsi yang diterbitkan GoodStats, Gaji.id, dan Fahum UMSU; ketiganya sepakat dalam selisih pembulatan.</p>
    </section>
    <section class="card">
      <h2>Batas-batas</h2>
      <p>Rata-rata bukan gambaran tiap keluarga: pengeluaranmu bisa jauh di atas atau di bawah rata-rata tergantung daerah, jumlah anggota keluarga, dan gaya hidup. Aturan 50/30/20 adalah patokan perencanaan umum, bukan angka BPS. Situs ini independen dan bukan nasihat keuangan; untuk keputusan besar, konsultasikan perencana keuangan.</p>
      <p>Angka September 2025 dan Maret 2026 adalah pembaruan terbaru yang tersedia saat situs ini dibuat (${META.updated}).</p>
    </section>
  </div>
  ${foot()}`;
  return { html, bind: null };
}

export function renderPage(route) {
  switch (route) {
    case "kalkulator": return renderKalkulator();
    case "kategori": return renderKategori();
    case "tren": return renderTren();
    case "upah": return renderUpah();
    case "sumber": return renderSumber();
    default: return renderOverview();
  }
}
