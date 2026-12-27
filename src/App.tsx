import { useEffect, useRef, useState } from "react";
import { savePlace, unsavePlace } from "./api";
import CategoryChips from "./components/CategoryChips";
import Header from "./components/Header";
import PlaceList from "./components/PlaceList";
import SearchForm, { type SearchValues } from "./components/SearchForm";
import TabBar from "./components/TabBar";
import Toast from "./components/Toast";
import { usePlaces } from "./hooks/usePlaces";
import type { Place, RoomFilter, TabId } from "./types";

/** Halaman Beranda NginapYuk: mencari rumah warga yang menerima pelancong. */
export default function App() {
  const [tab, setTab] = useState<TabId>("beranda");
  const [roomType, setRoomType] = useState<RoomFilter>("Semua");
  const [search, setSearch] = useState<SearchValues | null>(null);
  /** placeId -> id catatan di /saved, dipakai saat menghapus. */
  const [saved, setSaved] = useState<Map<string, string>>(new Map());
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  /** Tempat yang permintaannya masih berjalan, agar klik ganda tidak mengirim dua kali. */
  const pending = useRef<Set<string>>(new Set());

  const { state, retry } = usePlaces(roomType, search?.city ?? "");

  // Bersihkan timer toast saat komponen dilepas.
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const showToast = (message: string) => {
    window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(null), 2500);
  };

  const toggleSave = async (place: Place) => {
    if (pending.current.has(place.id)) return;
    pending.current.add(place.id);
    const savedId = saved.get(place.id);

    try {
      if (savedId) {
        await unsavePlace(savedId);
        setSaved((prev) => {
          const next = new Map(prev);
          next.delete(place.id);
          return next;
        });
        showToast("Dihapus dari tersimpan");
      } else {
        const item = await savePlace(place.id);
        setSaved((prev) => new Map(prev).set(place.id, item.id));
        showToast("Tersimpan");
      }
    } catch {
      showToast(savedId ? "Gagal menghapus. Coba lagi." : "Gagal menyimpan. Coba lagi.");
    } finally {
      pending.current.delete(place.id);
    }
  };

  const listTitle = search ? `Tuan rumah di ${search.city}` : "Rumah warga untuk pelancong";

  return (
    <div className="app" id="top">
      <Header savedCount={saved.size} />

      <main className="main">
        {tab === "beranda" ? (
          <>
            <SearchForm onSearch={setSearch} />
            <CategoryChips active={roomType} onChange={setRoomType} />
            <PlaceList
              title={listTitle}
              state={state}
              savedIds={new Set(saved.keys())}
              onToggleSave={toggleSave}
              onRetry={retry}
            />
          </>
        ) : (
          <p className="placeholder">Halaman “{tab}” belum tersedia.</p>
        )}
      </main>

      <TabBar active={tab} onChange={setTab} />
      <Toast message={toast} />
    </div>
  );
}
