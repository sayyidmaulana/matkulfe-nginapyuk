interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

/** Keadaan galat: pesan yang jelas dan tombol untuk mencoba lagi. */
export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="state state--error" role="alert">
      <p className="state__title">Data belum bisa dimuat.</p>
      <p className="state__text">{message}</p>
      <button type="button" className="btn btn--secondary" onClick={onRetry}>
        Coba lagi
      </button>
    </div>
  );
}
