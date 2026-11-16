# NginapYuk – Beranda

Implementasi halaman **Beranda** dari wireframe Tugas 1 (aplikasi pencari tempat menginap dan rekomendasi warga lokal, studi kasus Couchsurfing) memakai **React + TypeScript** (Vite) dan CSS murni.

Desain sumber: [Figma – NginapYuk Wireframe & Prototipe](https://www.figma.com/design/qwfcwe4pNY8UWrjRHEgR3B/NginapYuk-%E2%80%93-Wireframe---Prototipe)

## Komponen

| # | Komponen | Berkas | Perilaku |
|---|----------|--------|----------|
| 1 | Header | `src/components/Header.tsx` | Logo dan penghitung tempat tersimpan |
| 2 | Form pencarian | `src/components/SearchForm.tsx` | Validasi kota (min. 3 huruf) dan tanggal (tidak boleh lampau) |
| 3 | Chip filter kategori | `src/components/CategoryChips.tsx` | Satu chip aktif, menyaring daftar |
| 4 | Kartu rekomendasi | `src/components/PlaceCard.tsx` | Tombol simpan (toggle), lencana terverifikasi |
| 5 | Tab bar (footer) | `src/components/TabBar.tsx` | Navigasi Beranda / Pesan / Akun |
| 6 | Toast | `src/components/Toast.tsx` | Umpan balik "Tersimpan" |

## Struktur proyek

```
index.html            # titik masuk (di folder akar)
src/
  main.tsx            # mounting React
  App.tsx             # state halaman dan komposisi komponen
  styles.css          # semua gaya; warna & spasi memakai CSS custom property (:root)
  types.ts            # tipe TypeScript bersama
  data/places.ts      # data contoh
  components/         # komponen UI
.github/workflows/    # deploy otomatis ke GitHub Pages (opsional)
```

## Cara menjalankan

Butuh Node.js 18 atau lebih baru.

```bash
npm install
npm run dev        # server pengembangan
npm run build      # cek tipe + build produksi ke dist/
npm run preview    # pratinjau hasil build
```

## Deploy ke GitHub Pages (opsional)

1. Push ke branch `main`.
2. Di GitHub: *Settings → Pages → Source: GitHub Actions*.
3. Workflow `deploy.yml` membangun dan mempublikasikan situs otomatis.

## Keputusan desain

- Token desain (warna, spasi 8/16/24/32/48, radius 12, tinggi kontrol 48) diambil dari wireframe dan disimpan sebagai custom property di `:root`.
- HTML semantik (`header`, `main`, `section`, `nav`, `footer`), label terhubung ke input, `aria-pressed` pada tombol toggle, dan `role="status"` pada toast.
- Data masih dummy di `src/data/places.ts`; belum ada backend.
