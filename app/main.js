// main.js — boot dan router KasKeluarga.
// Satu tugas: membaca hash rute (#/, #/kalkulator, …), merender halaman
// dari views.js ke #app, lalu mengikat kontrol halaman itu.
// Tidak ada angka di sini; semua angka datang dari data.js lewat views.js.

import { renderPage } from "./views.js";

const app = document.getElementById("app");

function routeFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, "").split("/")[0];
  return raw || "";
}

function render() {
  const route = routeFromHash();
  const page = renderPage(route);
  app.innerHTML = page.html;
  if (page.bind) page.bind();
  document.title = route
    ? `KasKeluarga — ${route[0].toUpperCase() + route.slice(1)}`
    : "KasKeluarga — Anggaran Rumah Tangga Indonesia";
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
