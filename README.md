# NginapYuk

Aplikasi web untuk pelancong yang mencari tempat menginap di rumah warga lokal, lengkap dengan harga, rating, dan jarak ke pusat kota. Dibuat untuk mata kuliah Pemrograman Frontend ITTS dengan Couchsurfing sebagai studi kasus.

![Halaman Beranda NginapYuk di desktop: form pencarian kota dan tanggal, filter jenis hunian, dan daftar kartu rumah warga](docs/beranda-desktop.jpg)

Demo: https://matkulfe-nginapyuk.vercel.app

Desain sumber: [wireframe dan prototipe NginapYuk di Figma](https://www.figma.com/design/qwfcwe4pNY8UWrjRHEgR3B/NginapYuk-%E2%80%93-Wireframe---Prototipe)

## Fitur

- Melihat daftar rumah warga di 6 kota beserta harga, tuan rumah, rating, dan jarak
- Mencari tempat menurut kota, dengan validasi isian kota dan tanggal
- Menyaring menurut jenis hunian: kamar pribadi, rumah utuh, atau kamar bersama
- Menyimpan dan menghapus tempat favorit
- Tampilan yang jelas saat data memuat, kosong, atau galat, dengan tombol "Coba lagi"
- Tata letak responsif untuk ponsel, tablet, dan desktop

## Cara menjalankan

Butuh Node.js 20.6 atau lebih baru.

```bash
git clone https://github.com/sayyidmaulana/matkulfe-nginapyuk.git
cd matkulfe-nginapyuk
npm install
cp .env.example .env.local
npm run seed       # mengisi data contoh ke MockAPI (aman diulang)
npm run dev        # server pengembangan
npm run build      # cek tipe + build produksi ke dist/
npm run preview    # pratinjau hasil build
```

## Teknologi

- React 18 dan TypeScript
- Vite 5
- CSS murni dengan custom property sebagai design token
- MockAPI sebagai REST API tiruan
- Vercel untuk hosting

## Struktur proyek

```text
index.html            # titik masuk (di folder akar)
docs/                 # tangkapan layar dan audit responsif
scripts/seed.mjs      # mengisi data contoh ke MockAPI
src/
  main.tsx            # mounting React
  App.tsx             # state halaman dan komposisi komponen
  api.ts              # semua panggilan ke API
  hooks/usePlaces.ts  # memuat data dan menentukan empat keadaan
  photos.ts           # foto ilustrasi menurut jenis hunian
  format.ts           # format rupiah dan rating
  styles.css          # semua gaya; warna & spasi memakai CSS custom property (:root)
  types.ts            # tipe TypeScript bersama
  components/         # komponen UI
```

## Komponen

| # | Komponen | Berkas | Perilaku |
|---|----------|--------|----------|
| 1 | Header | `src/components/Header.tsx` | Logo dan penghitung tempat tersimpan |
| 2 | Form pencarian | `src/components/SearchForm.tsx` | Validasi kota (min. 3 huruf) dan tanggal (tidak boleh lampau) |
| 3 | Chip filter jenis hunian | `src/components/CategoryChips.tsx` | Satu chip aktif, menyaring daftar |
| 4 | Daftar tempat | `src/components/PlaceList.tsx` | Menampilkan keadaan memuat, berhasil, kosong, atau galat |
| 5 | Kartu rumah warga | `src/components/PlaceCard.tsx` | Harga, tuan rumah, rating, tombol simpan (toggle) |
| 6 | Pesan galat | `src/components/ErrorMessage.tsx` | Penjelasan galat dan tombol "Coba lagi" |
| 7 | Tab bar | `src/components/TabBar.tsx` | Navigasi Beranda / Pesan / Akun |
| 8 | Toast | `src/components/Toast.tsx` | Umpan balik simpan/hapus, termasuk saat gagal |

## API

Data berasal dari [MockAPI](https://mockapi.io). Alamat dasarnya diatur lewat `VITE_API_URL`.

| Metode | Endpoint | Kegunaan |
|--------|----------|----------|
| GET | `/places?roomType=&city=` | Daftar rumah warga, disaring menurut jenis hunian dan kota |
| POST | `/saved` | Menyimpan tempat, body `{ placeId, createdAt }` |
| DELETE | `/saved/:id` | Menghapus tempat dari tersimpan |

| Keadaan | Kapan | Tampilan |
|---------|-------|----------|
| Memuat | Permintaan berjalan | Kerangka kartu (skeleton) |
| Berhasil | Ada data | Daftar `PlaceCard` |
| Kosong | Hasil `[]`, atau 404 saat memakai filter | "Belum ada tuan rumah." |
| Galat | Jaringan putus atau status selain 2xx | `ErrorMessage` dengan tombol "Coba lagi" |

## Deploy ke Vercel

1. Impor repo ini di Vercel dengan preset **Vite** (build `npm run build`, output `dist`).
2. Tambahkan environment variable `VITE_API_URL` dengan nilai dari `.env.example`.
3. Klik **Deploy**. Bila variabel diubah, lakukan deploy ulang.

## Keputusan desain

- Token desain (spasi 8/16/24/32/48, radius 12, tinggi kontrol 48) diambil dari wireframe dan disimpan sebagai custom property di `:root`.
- Warna: navy `#12305c` untuk elemen utama (header, tombol, chip aktif) dan biru muda `#e1f0fc` untuk latar dan aksen. Wireframe aslinya hitam-putih.
- HTML semantik (`header`, `main`, `section`, `nav`, `footer`), label terhubung ke input, `aria-pressed` pada tombol toggle, dan `role="status"` pada toast.
- Foto tempat hanya ilustrasi, bukan foto rumah sebenarnya. Foto: [Unsplash](https://unsplash.com). Bila foto gagal dimuat, kartu menampilkan kotak "Foto".
- Daftar tersimpan hanya berlaku selama halaman terbuka: belum ada login, jadi catatan di `/saved` tidak bisa dibedakan per pengguna.

## Tim

Tim NginapYuk:

- Sayyid Maulana Khakul Yakin — desain, komponen UI, integrasi API, dan deploy
