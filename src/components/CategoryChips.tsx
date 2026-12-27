import type { RoomFilter } from "../types";

const OPTIONS: RoomFilter[] = ["Semua", "Kamar pribadi", "Rumah utuh", "Kamar bersama"];

interface CategoryChipsProps {
  active: RoomFilter;
  onChange: (value: RoomFilter) => void;
}

/** Chip filter jenis hunian — hanya satu chip aktif (aria-pressed). */
export default function CategoryChips({ active, onChange }: CategoryChipsProps) {
  return (
    <div className="chips" role="group" aria-label="Filter jenis hunian">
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
