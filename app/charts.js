// charts.js — grafik SVG murni untuk KasKeluarga.
// Satu tugas: menggambar batang, garis, dan donat dari angka data.js
// tanpa library eksternal, supaya situs tetap bekerja sepenuhnya offline.
// Semua label memakai angka yang sama dengan tabel di halaman.

export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / p;
  const m = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return m * p;
}

// Batang horizontal: [{label, value}] — dipakai di halaman Kategori dan Ringkasan.
export function barChart(rows, opts = {}) {
  const w = opts.width || 640;
  const labelW = opts.labelWidth || 230;
  const rowH = opts.rowHeight || 30;
  const h = rows.length * rowH + 14;
  const max = niceMax(Math.max(...rows.map((r) => r.value)));
  const barW = w - labelW - 90;
  const color = opts.color || "#166534";
  const fmt = opts.format || ((n) => "Rp" + Math.round(n).toLocaleString("id-ID"));
  let out = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(opts.aria || "Grafik batang")}">`;
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const bw = Math.max(2, (r.value / max) * barW);
    out += `<text x="0" y="${y + 15}" font-size="12" fill="#33463a">${esc(r.label ?? r.name ?? "")}</text>`;
    out += `<rect x="${labelW}" y="${y + 3}" width="${bw}" height="16" rx="3" fill="${r.color || color}"/>`;
    out += `<text x="${labelW + bw + 8}" y="${y + 16}" font-size="12" fill="#1b2a21" font-weight="600">${esc(fmt(r.value))}</text>`;
  });
  out += "</svg>";
  return out;
}

// Garis tren: [{year, value}] — dipakai di halaman Tren.
export function lineChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 74;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const max = niceMax(Math.max(...points.map((p) => p.value)));
  const min = 0;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const x = (i) => padL + (i / (points.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const fmt = opts.format || ((n) => "Rp" + Math.round(n / 1000).toLocaleString("id-ID") + " rb");
  let out = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(opts.aria || "Grafik garis")}">`;
  for (let g = 0; g <= 4; g++) {
    const gv = (max / 4) * g;
    const gy = y(gv);
    out += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#e3ddd0" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${gy + 4}" font-size="11" fill="#5b6b60" text-anchor="end">${esc(fmt(gv))}</text>`;
  }
  const d = points.map((p, i) => (i === 0 ? "M" : "L") + x(i).toFixed(1) + " " + y(p.value).toFixed(1)).join(" ");
  out += `<path d="${d}" fill="none" stroke="#166534" stroke-width="2.5" stroke-linejoin="round"/>`;
  out += `<path d="${d} L${x(points.length - 1).toFixed(1)} ${padT + ih} L${x(0).toFixed(1)} ${padT + ih} Z" fill="#166534" fill-opacity="0.07"/>`;
  points.forEach((p, i) => {
    const show = i === 0 || i === points.length - 1 || i % 3 === 0;
    out += `<circle cx="${x(i)}" cy="${y(p.value)}" r="4" fill="#166534" stroke="#f8f6f0" stroke-width="1.5"/>`;
    if (show) {
      out += `<text x="${x(i)}" y="${y(p.value) - 10}" font-size="11" font-weight="600" fill="#1b2a21" text-anchor="middle">${esc(fmt(p.value))}</text>`;
    }
    out += `<text x="${x(i)}" y="${h - 8}" font-size="11" fill="#5b6b60" text-anchor="middle">${p.year}</text>`;
  });
  out += "</svg>";
  return out;
}

// Donat dua bagian: dipakai untuk pangsa makanan vs bukan makanan.
export function donut(parts, opts = {}) {
  const size = opts.size || 180;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let offset = 25; // mulai dari atas
  let out = `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${esc(opts.aria || "Grafik donat")}">`;
  parts.forEach((p) => {
    const frac = p.value / total;
    const dash = frac * 100;
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="26" stroke-dasharray="${dash.toFixed(2)} ${(100 - dash).toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" pathLength="100"/>`;
    offset -= dash;
  });
  out += `<text x="${cx}" y="${cy - 2}" font-size="22" font-weight="700" fill="#1b2a21" text-anchor="middle">${esc(opts.center || "")}</text>`;
  out += `<text x="${cx}" y="${cy + 18}" font-size="11" fill="#5b6b60" text-anchor="middle">${esc(opts.centerSub || "")}</text>`;
  out += "</svg>";
  return out;
}
