/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Alamat dasar API, mis. https://xxxx.mockapi.io/api/v1 */
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
