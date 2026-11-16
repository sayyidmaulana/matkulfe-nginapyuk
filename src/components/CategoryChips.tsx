import type { CategoryFilter } from "../types";

const OPTIONS: CategoryFilter[] = ["Semua", "Kuliner", "Wisata", "Belanja"];

interface CategoryChipsProps {
  active: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
}

/** Komponen 3: Chip filter kategori — hanya satu chip aktif (aria-pressed). */
export default function CategoryChips({ active, onChange }: CategoryChipsProps) {
  return (
    <div className="chips" role="group" aria-label="Filter kategori">
      {OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          className={`chip${option === active ? " chip--active" : ""}`}
          aria-pressed={option === active}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
