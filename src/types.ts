/** Jenis hunian yang ditawarkan tuan rumah. */
export type RoomType = "Kamar pribadi" | "Rumah utuh" | "Kamar bersama";

/** Pilihan chip filter; "Semua" hanya dipakai sebagai nilai filter. */
export type RoomFilter = "Semua" | RoomType;

/** Rumah warga yang membuka diri untuk pelancong (data dari API). */
export interface Place {
  id: string;
  name: string; // nama tuan rumah
  title: string; // judul rumah / kamar
  city: string;
  roomType: RoomType;
  pricePerNight: number; // rupiah
  rating: number;
  reviewCount: number;
  distanceKm: number;
  maxGuests: number;
  verified: boolean;
}

/** Catatan "tempat tersimpan" di API. */
export interface SavedItem {
  id: string;
  placeId: string;
  createdAt: string;
}

/** Empat keadaan data saat memuat daftar dari API. */
export type PlacesState =
  | { status: "loading" }
  | { status: "success"; data: Place[] }
  | { status: "empty" }
  | { status: "error"; message: string };

export type TabId = "beranda" | "pesan" | "akun";
