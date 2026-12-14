# PT M10 — Audit & Perbaikan Responsif

Proyek: NginapYuk – Beranda (PT M9). Pengujian: Chrome Device Mode di 360, 768 dan 1280px, serta zoom 200% (1280px → lebar efektif 640px, 360px → lebar efektif 180px).

Semua perbaikan ada di `src/styles.css`.

## Ringkasan pengukuran

| Kondisi | Lebar konten (scrollWidth) | Gulir horizontal | Target sentuh < 44px | Gambar meluap |
|---|---|---|---|---|
| 360px, sebelum | 360 | Tidak | 15 elemen (chip 40px, simpan 40×40, logo 24px) | Tidak |
| 360px zoom 200%, sebelum | **225 dari 180** | **Ya** | 15 elemen | Kotak foto mendesak isi kartu |
| 1280px, sebelum | 1280 | Tidak | 15 elemen | Tidak (kolom tetap 480px) |
| Semua kondisi, sesudah | sama dengan lebar layar | Tidak | 0 | Tidak |

## Temuan 1: target sentuh kurang dari 44px

- **Lebar layar:** 360px (terjadi juga di 768 dan 1280px)
- **Masalah:** Chip kategori hanya setinggi 40px dan tombol simpan (ikon penanda) di tiap kartu hanya 40×40px. Tautan logo "NginapYuk" juga hanya setinggi 24px, jadi mudah meleset saat diketuk dengan jari.
- **Penyebab:** `.chip { min-height: 40px; }` dan `.card__save { width: 40px; height: 40px; }`. Logo `.header__logo` adalah tautan inline tanpa tinggi minimum.
- **Perbaikan:**

```css
:root { --touch-target: 44px; }
.chip { min-height: var(--touch-target); }
.card__save { width: var(--touch-target); height: var(--touch-target); }
.header__logo { display: inline-flex; align-items: center; min-height: var(--touch-target); }
```

## Temuan 2: gulir horizontal, kartu dan header meluap

- **Lebar layar:** 360px dengan zoom 200% (lebar efektif 180px)
- **Masalah:** Halaman bisa digulir ke samping (lebar konten 225px pada layar 180px). Nama tempat dan lencana "Terverifikasi" terpotong di tepi kanan. Di header, "0 tersimpan" turun ke dua baris dan terpotong karena tinggi header tetap.
- **Penyebab:** Kotak foto `.card__photo` lebarnya tetap 96px dan `flex: none`, ditambah tombol simpan 40px, sehingga `.card__body` tidak kebagian ruang. Header memakai `height: 56px` (tetap) tanpa `flex-wrap`, jadi teks yang terbungkus meluap keluar header.
- **Perbaikan:**

```css
.card__photo { width: clamp(64px, 25vw, 96px); aspect-ratio: 1; overflow: hidden; }
.card__body { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.badge { max-width: 100%; }
img, picture, video, svg { display: block; max-width: 100%; height: auto; }

@media (max-width: 320px) {
  .card { flex-wrap: wrap; }
  .card__photo { width: 100%; aspect-ratio: 16 / 9; }
}

.header { flex-wrap: wrap; column-gap: 16px; min-height: var(--header-height); }
.header__saved { white-space: nowrap; }
```

## Temuan 3: tata letak desktop tetap selebar ponsel

- **Lebar layar:** 1280px (juga 768px)
- **Masalah:** Konten tetap berupa satu kolom 480px di tengah layar dan dua pertiga layar kosong. Kartu tersusun satu per baris, jadi pengguna harus menggulir jauh.
- **Penyebab:** `--content-width: 480px` tidak pernah diubah di media query. `.places__list` memakai `flex-direction: column`, jadi kartu selalu satu kolom.
- **Perbaikan:**

```css
.places__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 16px;
}
@media (min-width: 768px)  { :root { --content-width: 720px; } }
@media (min-width: 1024px) {
  :root { --content-width: 1040px; }
  .search__form { display: grid; grid-template-columns: 2fr 1fr auto; align-items: start; }
}
```

## Temuan tambahan: toast terbungkus

- **Lebar layar:** 360px
- **Masalah:** Toast "Dihapus dari tersimpan" pecah menjadi dua baris di dalam pil.
- **Penyebab:** `.toast-region` diposisikan `left: 50%; transform: translateX(-50%)` tanpa lebar, sehingga lebarnya dibatasi 50% layar (180px).
- **Perbaikan:**

```css
.toast-region { left: 16px; right: 16px; display: flex; justify-content: center; }
.toast { max-width: 100%; text-align: center; }
```

## Tangkapan layar

Folder `docs/responsif/`:

- `sebelum/` dan `sesudah/`: tangkapan layar per kondisi (360, 768, 1280, 1280-zoom200, 360-zoom200)
- `perbandingan/`: gambar sebelum dan sesudah berdampingan

## Pemeriksaan akhir

- [x] Tidak ada gulir horizontal di 360px dan pada zoom 200% (scrollWidth = lebar layar)
- [x] Semua tombol dan tautan ≥ 44×44px
- [x] Gambar dan kotak foto tidak meluap dari kartu
