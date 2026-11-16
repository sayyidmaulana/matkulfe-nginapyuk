import type { Place } from "../types";

/** Data contoh (dummy) untuk rekomendasi warga lokal. */
export const PLACES: Place[] = [
  { id: 1, name: "Warung Gudeg Pagi", category: "Kuliner", city: "Yogyakarta", host: "Rani", verified: true },
  { id: 2, name: "Sunrise di Bukit", category: "Wisata", city: "Yogyakarta", host: "Joko", verified: true },
  { id: 3, name: "Pasar Pagi", category: "Belanja", city: "Yogyakarta", host: "Sari", verified: true },
  { id: 4, name: "Soto Pak Karto", category: "Kuliner", city: "Yogyakarta", host: "Joko", verified: true },
  { id: 5, name: "Bakmi Jawa Malam", category: "Kuliner", city: "Yogyakarta", host: "Sari", verified: false },
  { id: 6, name: "Batagor Kingsley", category: "Kuliner", city: "Bandung", host: "Dewi", verified: true },
  { id: 7, name: "Kawah Putih", category: "Wisata", city: "Bandung", host: "Bima", verified: true },
  { id: 8, name: "Pasar Baru Trade Center", category: "Belanja", city: "Bandung", host: "Dewi", verified: false },
  { id: 9, name: "Bakso President", category: "Kuliner", city: "Malang", host: "Bima", verified: true },
  { id: 10, name: "Jodipan Kampung Warna", category: "Wisata", city: "Malang", host: "Sari", verified: true },
];
