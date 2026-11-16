import type { Place } from "../types";

interface PlaceCardProps {
  place: Place;
  saved: boolean;
  onToggleSave: (place: Place) => void;
}

/** Komponen 4: Kartu rekomendasi — dengan tombol simpan (toggle) dan lencana terverifikasi. */
export default function PlaceCard({ place, saved, onToggleSave }: PlaceCardProps) {
  return (
    <li className="card">
      <div className="card__photo" role="img" aria-label={`Foto ${place.name}`}>Foto</div>

      <div className="card__body">
        <h3 className="card__name">{place.name}</h3>
        <p className="card__category">{place.category} · {place.city}</p>
        <p className="card__host">Oleh {place.host}, warga lokal</p>
        {place.verified && <span className="badge">✔ Terverifikasi</span>}
      </div>

      <button
        type="button"
        className={`card__save${saved ? " card__save--on" : ""}`}
        aria-pressed={saved}
        aria-label={saved ? `Hapus ${place.name} dari tersimpan` : `Simpan ${place.name}`}
        onClick={() => onToggleSave(place)}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path
            d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </li>
  );
}
