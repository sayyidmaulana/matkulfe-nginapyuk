interface HeaderProps {
  /** Jumlah tempat yang disimpan, ditampilkan sebagai penghitung. */
  savedCount: number;
}

/** Komponen 1: Header — logo dan penghitung tempat tersimpan. */
export default function Header({ savedCount }: HeaderProps) {
  return (
    <header className="header">
      <a className="header__logo" href="#top" aria-label="NginapYuk, ke atas">
        NginapYuk
      </a>
      <p className="header__saved" aria-live="polite">
        <span className="header__saved-count">{savedCount}</span> tersimpan
      </p>
    </header>
  );
}
