import { useState } from "react";
import { formatRating, formatRupiah } from "../format";
import { photoUrl } from "../photos";
import type { Place } from "../types";

interface PlaceCardProps {
  place: Place;
  saved: boolean;
  onToggleSave: (place: Place) => void;
}

/** Kartu rumah warga: harga, tuan rumah, rating, jarak, dan tombol simpan (toggle). */
export default function PlaceCard({ place, saved, onToggleSave }: PlaceCardProps) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <li className="card">
      <div className="card__photo">
        {photoFailed ? (
          "Foto"
        ) : (
          <img
            src={photoUrl(place)}
            alt={`Ilustrasi ${place.title}`}
            width={400}
            height={400}
            loading="lazy"
            onError={() => setPhotoFailed(true)}
          />
        )}
      </div>

      <div className="card__body">
        <h3 className="card__name">{place.title}</h3>
        <p className="card__category">{place.roomType} · {place.city}</p>
        <p className="card__host">
          Tuan rumah {place.name} · {formatRating(place.rating)} ({place.reviewCount} ulasan) · ±{place.distanceKm} km
        </p>
        <p className="card__price">{formatRupiah(place.pricePerNight)} / malam</p>
        {place.verified && <span className="badge">✔ Terverifikasi</span>}
      </div>

      <button
        type="button"
        className={`card__save${saved ? " card__save--on" : ""}`}
        aria-pressed={saved}
        aria-label={saved ? `Hapus ${place.title} dari tersimpan` : `Simpan ${place.title}`}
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
