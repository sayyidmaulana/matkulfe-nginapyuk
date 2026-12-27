import { useCallback, useEffect, useState } from "react";
import { getPlaces } from "../api";
import type { PlacesState } from "../types";

/**
 * Memuat daftar tempat dan menerjemahkannya ke empat keadaan:
 * loading, success, empty, error. `retry` mengulang permintaan.
 */
export function usePlaces(roomType: string, city: string) {
  const [state, setState] = useState<PlacesState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });

    getPlaces({ roomType, city }, controller.signal)
      .then((data) => setState(data.length > 0 ? { status: "success", data } : { status: "empty" }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return; // diganti permintaan baru
        // fetch melempar TypeError bila jaringan putus
        const message =
          error instanceof TypeError
            ? "Tidak dapat terhubung ke server. Periksa koneksi internet."
            : error instanceof Error
              ? error.message
              : "Terjadi kesalahan tak dikenal.";
        setState({ status: "error", message });
      });

    return () => controller.abort();
  }, [roomType, city, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { state, retry };
}
