/** Kategori rekomendasi. "Semua" hanya dipakai sebagai nilai filter. */
export type Category = "Kuliner" | "Wisata" | "Belanja";

/** Pilihan chip pada filter kategori. */
export type CategoryFilter = "Semua" | Category;

export interface Place {
  id: number;
  name: string;
  category: Category;
  city: string;
  host: string;
  verified: boolean;
}

export type TabId = "beranda" | "pesan" | "akun";
