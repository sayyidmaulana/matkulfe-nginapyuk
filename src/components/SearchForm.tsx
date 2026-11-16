import { useState, type FormEvent } from "react";

export interface SearchValues {
  city: string;
  date: string;
}

interface SearchFormProps {
  onSearch: (values: SearchValues) => void;
}

/** Tanggal hari ini menurut zona waktu perangkat (YYYY-MM-DD), batas minimum input tanggal. */
const today = (): string => {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
};

/**
 * Komponen 2: Form pencarian — validasi sisi klien.
 * Aturan: kota wajib diisi (min. 3 huruf), tanggal tidak boleh sebelum hari ini.
 */
export default function SearchForm({ onSearch }: SearchFormProps) {
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [errors, setErrors] = useState<{ city?: string; date?: string }>({});

  const validate = (): boolean => {
    const next: { city?: string; date?: string } = {};
    if (city.trim().length < 3) next.city = "Isi kota tujuan, minimal 3 huruf.";
    if (date && date < today()) next.date = "Tanggal tidak boleh sebelum hari ini.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validate()) onSearch({ city: city.trim(), date });
  };

  return (
    <section className="search" aria-labelledby="judul-cari">
      <h1 id="judul-cari" className="search__title">Mau ke mana?</h1>
      <form className="search__form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="kota" className="sr-only">Kota tujuan</label>
          <input
            id="kota"
            className="input"
            type="text"
            placeholder="Kota tujuan"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "kota-error" : undefined}
          />
          {errors.city && <p id="kota-error" className="field__error" role="alert">{errors.city}</p>}
        </div>

        <div className="field">
          <label htmlFor="tanggal" className="sr-only">Tanggal menginap</label>
          <input
            id="tanggal"
            className="input"
            type="date"
            min={today()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "tanggal-error" : undefined}
          />
          {errors.date && <p id="tanggal-error" className="field__error" role="alert">{errors.date}</p>}
        </div>

        <button type="submit" className="btn btn--primary">Cari</button>
      </form>
    </section>
  );
}
