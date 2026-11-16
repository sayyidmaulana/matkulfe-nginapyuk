import type { Place } from "../types";
import PlaceCard from "./PlaceCard";

interface PlaceListProps {
  title: string;
  places: Place[];
  savedIds: Set<number>;
  onToggleSave: (place: Place) => void;
}

/** Daftar kartu rekomendasi, lengkap dengan keadaan kosong. */
export default function PlaceList({ title, places, savedIds, onToggleSave }: PlaceListProps) {
  return (
    <section className="places" aria-labelledby="judul-rekomendasi">
      <h2 id="judul-rekomendasi" className="places__title">{title}</h2>
      {places.length === 0 ? (
        <p className="places__empty">Belum ada rekomendasi untuk pilihan ini.</p>
      ) : (
        <ul className="places__list">
          {places.map((place) => (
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
