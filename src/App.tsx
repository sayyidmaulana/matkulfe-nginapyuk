import { useEffect, useMemo, useRef, useState } from "react";
import CategoryChips from "./components/CategoryChips";
import Header from "./components/Header";
import PlaceList from "./components/PlaceList";
import SearchForm, { type SearchValues } from "./components/SearchForm";
import TabBar from "./components/TabBar";
import Toast from "./components/Toast";
import { PLACES } from "./data/places";
import type { CategoryFilter, Place, TabId } from "./types";

/** Halaman Beranda NginapYuk (wireframe Tugas 1, halaman 1). */
export default function App() {
  const [tab, setTab] = useState<TabId>("beranda");
  const [category, setCategory] = useState<CategoryFilter>("Semua");
  const [search, setSearch] = useState<SearchValues | null>(null);
  const [savedIds, setSavedIds] = useState<Set<number>>(new Set());
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  // Bersihkan timer toast saat komponen dilepas.
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const showToast = (message: string) => {
    window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(null), 1800);
  };

  const toggleSave = (place: Place) => {
    const next = new Set(savedIds);
    if (next.has(place.id)) {
      next.delete(place.id);
      showToast("Dihapus dari tersimpan");
    } else {
      next.add(place.id);
      showToast("Tersimpan");
    }
    setSavedIds(next);
  };

  // Filter berdasarkan kota (hasil pencarian) dan kategori (chip).
  const visiblePlaces = useMemo(
    () =>
      PLACES.filter((p) => {
        const cityOk = !search || p.city.toLowerCase().includes(search.city.toLowerCase());
        const categoryOk = category === "Semua" || p.category === category;
        return cityOk && categoryOk;
      }),
    [search, category],
  );

  const listTitle = search ? `Rekomendasi warga lokal di ${search.city}` : "Rekomendasi warga lokal";

  return (
    <div className="app" id="top">
      <Header savedCount={savedIds.size} />

      <main className="main">
        {tab === "beranda" ? (
          <>
            <SearchForm onSearch={setSearch} />
            <CategoryChips active={category} onChange={setCategory} />
            <PlaceList
              title={listTitle}
              places={visiblePlaces}
              savedIds={savedIds}
              onToggleSave={toggleSave}
            />
          </>
        ) : (
          <p className="placeholder">Halaman “{tab}” belum diimplementasikan di Tugas 2.</p>
        )}
      </main>

      <TabBar active={tab} onChange={setTab} />
      <Toast message={toast} />
    </div>
  );
}
