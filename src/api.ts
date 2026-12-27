import type { Place, SavedItem } from "./types";

/** Alamat dasar API; diatur lewat VITE_API_URL (lihat .env.example). */
const BASE = import.meta.env.VITE_API_URL;

function baseUrl(): string {
  if (!BASE) throw new Error("VITE_API_URL belum diatur. Salin .env.example menjadi .env.local.");
  return BASE;
}

/**
 * Rapikan satu data dari API. Angka bisa datang sebagai teks ("4.8"), dan data acak
 * MockAPI bisa tidak lengkap; data tanpa judul atau harga dilewati (null).
 */
function toPlace(raw: Partial<Record<keyof Place, unknown>>): Place | null {
  const num = (value: unknown): number => Number(value) || 0;
  const pricePerNight = num(raw.pricePerNight);
  if (!raw.id || !raw.title || pricePerNight <= 0) return null;
  return {
    id: String(raw.id),
    name: String(raw.name ?? "Tanpa nama"),
    title: String(raw.title),
    city: String(raw.city ?? "-"),
    roomType: (raw.roomType ?? "Kamar pribadi") as Place["roomType"],
    pricePerNight,
    rating: num(raw.rating),
    reviewCount: num(raw.reviewCount),
    distanceKm: num(raw.distanceKm),
    maxGuests: num(raw.maxGuests),
    verified: raw.verified === true || raw.verified === "true",
  };
}

export interface PlaceFilter {
  roomType?: string;
  city?: string;
}

/**
 * GET /places — daftar rumah warga.
 * roomType dan city disaring di server. MockAPI dapat membalas 404 saat filter
 * tidak menemukan apa pun, jadi 404 berarti "kosong" hanya bila ada filter;
 * tanpa filter, 404 berarti alamat atau resource salah (galat).
 */
export async function getPlaces(filter: PlaceFilter, signal?: AbortSignal): Promise<Place[]> {
  const qs = new URLSearchParams();
  if (filter.roomType && filter.roomType !== "Semua") qs.set("roomType", filter.roomType);
  if (filter.city) qs.set("city", filter.city);

  const query = qs.toString();
  const res = await fetch(`${baseUrl()}/places${query ? `?${query}` : ""}`, { signal });
  if (res.status === 404 && query) return [];
  if (!res.ok) throw new Error(`Server membalas status ${res.status}.`);

  const data: unknown = await res.json();
  if (!Array.isArray(data)) throw new Error("Format data dari server tidak dikenali.");
  return data.map(toPlace).filter((place): place is Place => place !== null);
}

/** POST /saved — simpan satu tempat. */
export async function savePlace(placeId: string): Promise<SavedItem> {
  const res = await fetch(`${baseUrl()}/saved`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ placeId, createdAt: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Gagal menyimpan (status ${res.status}).`);
  return res.json();
}

/** DELETE /saved/:id — hapus tempat dari daftar tersimpan. */
export async function unsavePlace(savedId: string): Promise<void> {
  const res = await fetch(`${baseUrl()}/saved/${savedId}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Gagal menghapus (status ${res.status}).`);
}
