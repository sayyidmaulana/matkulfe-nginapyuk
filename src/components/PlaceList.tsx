import type { Place, PlacesState } from "../types";
import ErrorMessage from "./ErrorMessage";
import PlaceCard from "./PlaceCard";

interface PlaceListProps {
  title: string;
  state: PlacesState;
  savedIds: Set<string>;
  onToggleSave: (place: Place) => void;
  onRetry: () => void;
}

/** Daftar tempat: menampilkan keadaan memuat, berhasil, kosong, atau galat. */
export default function PlaceList({ title, state, savedIds, onToggleSave, onRetry }: PlaceListProps) {
  return (
    <section className="places" aria-labelledby="judul-rekomendasi" aria-busy={state.status === "loading"}>
      <h2 id="judul-rekomendasi" className="places__title">{title}</h2>

      {state.status === "loading" && (
        <>
          <p className="sr-only" role="status">Memuat tuan rumah…</p>
          <ul className="places__list" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <li key={i} className="card card--skeleton">
                <div className="card__photo skeleton" />
                <div className="card__body">
                  <div className="skeleton skeleton--line" />
                  <div className="skeleton skeleton--line skeleton--short" />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {state.status === "error" && <ErrorMessage message={state.message} onRetry={onRetry} />}

      {state.status === "empty" && (
        <div className="state" role="status">
          <p className="state__title">Belum ada tuan rumah.</p>
          <p className="state__text">Coba kota atau jenis hunian yang berbeda.</p>
        </div>
      )}

      {state.status === "success" && (
        <ul className="places__list">
          {state.data.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              saved={savedIds.has(place.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
