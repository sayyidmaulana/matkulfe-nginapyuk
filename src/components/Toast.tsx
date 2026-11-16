interface ToastProps {
  message: string | null;
}

/** Komponen 6: Toast umpan balik singkat ("Tersimpan"). Dibacakan pembaca layar lewat role="status". */
export default function Toast({ message }: ToastProps) {
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {message && <p className="toast">{message}</p>}
    </div>
  );
}
