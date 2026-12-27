// Mengisi resource `places` di MockAPI dengan data contoh tuan rumah.
// Pakai: npm run seed   (butuh Node 20.6+; VITE_API_URL dibaca dari .env.local)
const BASE = process.env.VITE_API_URL;
if (!BASE) throw new Error("VITE_API_URL belum diatur. Salin .env.example menjadi .env.local.");

const columns = ["name", "title", "city", "roomType", "pricePerNight", "rating", "reviewCount", "distanceKm", "maxGuests", "verified"];
const rows = [
  ["Rani", "Kamar Teduh dekat Keraton", "Yogyakarta", "Kamar pribadi", 95000, 4.8, 12, 2, 2, true],
  ["Joko", "Rumah Joglo Kaliurang", "Yogyakarta", "Rumah utuh", 350000, 4.9, 27, 18, 6, true],
  ["Sari", "Kamar Bersama Prawirotaman", "Yogyakarta", "Kamar bersama", 50000, 4.5, 34, 3, 4, true],
  ["Bagus", "Kamar Pinggir Sawah Bantul", "Yogyakarta", "Kamar pribadi", 80000, 4.6, 9, 9, 2, false],
  ["Dewi", "Kamar Sejuk di Dago", "Bandung", "Kamar pribadi", 120000, 4.7, 21, 5, 2, true],
  ["Bima", "Rumah Kayu Lembang", "Bandung", "Rumah utuh", 400000, 4.8, 15, 14, 8, true],
  ["Lina", "Kamar Bersama Braga", "Bandung", "Kamar bersama", 60000, 4.3, 18, 1, 6, false],
  ["Agus", "Kamar Dekat Alun-alun", "Malang", "Kamar pribadi", 75000, 4.6, 11, 1, 2, true],
  ["Wulan", "Rumah Keluarga di Batu", "Malang", "Rumah utuh", 300000, 4.9, 22, 16, 7, true],
  ["Hadi", "Kamar Bersama Jodipan", "Malang", "Kamar bersama", 45000, 4.4, 8, 2, 4, false],
  ["Fajar", "Kamar Nyaman dekat Tunjungan", "Surabaya", "Kamar pribadi", 110000, 4.7, 19, 1, 2, true],
  ["Ratna", "Rumah Keluarga di Rungkut", "Surabaya", "Rumah utuh", 325000, 4.8, 13, 10, 6, true],
  ["Yusuf", "Kamar Bersama Gubeng", "Surabaya", "Kamar bersama", 55000, 4.4, 26, 3, 6, true],
  ["Mega", "Kamar Tenang di Wonokromo", "Surabaya", "Kamar pribadi", 90000, 4.5, 7, 5, 2, false],
  ["Putri", "Kamar Klasik dekat Kota Lama", "Semarang", "Kamar pribadi", 85000, 4.7, 16, 2, 2, true],
  ["Anton", "Rumah Sejuk di Gunungpati", "Semarang", "Rumah utuh", 280000, 4.9, 20, 14, 7, true],
  ["Nita", "Kamar Bersama Simpang Lima", "Semarang", "Kamar bersama", 50000, 4.3, 12, 1, 4, false],
  ["Slamet", "Kamar Teras di Tembalang", "Semarang", "Kamar pribadi", 70000, 4.6, 24, 9, 2, true],
  ["Dimas", "Kamar Ringkas di Tebet", "Jakarta", "Kamar pribadi", 150000, 4.6, 31, 7, 2, true],
  ["Maya", "Rumah Teduh di Cilandak", "Jakarta", "Rumah utuh", 500000, 4.8, 17, 14, 6, true],
  ["Rizky", "Kamar Bersama Cikini", "Jakarta", "Kamar bersama", 75000, 4.5, 38, 2, 6, true],
  ["Intan", "Kamar Kos Tamu di Kemanggisan", "Jakarta", "Kamar pribadi", 130000, 4.4, 10, 9, 1, false],
];

const existing = await fetch(`${BASE}/places`);
if (!existing.ok) throw new Error(`GET /places membalas ${existing.status}. Pastikan resource "places" sudah dibuat.`);
// Lewati judul yang sudah ada, jadi skrip ini aman dijalankan berulang kali.
const titles = new Set((await existing.json()).map((place) => place.title));

let added = 0;
for (const row of rows) {
  const host = Object.fromEntries(columns.map((key, i) => [key, row[i]]));
  if (titles.has(host.title)) continue;
  const res = await fetch(`${BASE}/places`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(host),
  });
  if (!res.ok) throw new Error(`Gagal menambah "${host.title}" (status ${res.status}).`);
  added += 1;
  console.log(`+ ${host.title} (${host.city})`);
}
console.log(`Selesai: ${added} ditambahkan, ${rows.length - added} sudah ada.`);
