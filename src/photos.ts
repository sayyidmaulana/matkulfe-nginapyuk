import type { Place, RoomType } from "./types";

/** Foto ilustrasi dari Unsplash (gratis dipakai), dikelompokkan menurut jenis hunian. */
const PHOTO_IDS: Record<RoomType, string[]> = {
  "Kamar pribadi": [
    "1522771739844-6a9f6d5f14af",
    "1595526114035-0d45ed16cfbf",
    "1611892440504-42a792e24d32",
    "1582719478250-c89cae4dc85b",
    "1631049307264-da0ec9d70304",
  ],
  "Rumah utuh": [
    "1568605114967-8130f3a36994",
    "1449158743715-0a90ebb6d2d8",
    "1518780664697-55e3ad937233",
    "1570129477492-45c003edd2be",
    "1600585154340-be6161a56a0c",
  ],
  "Kamar bersama": ["1555854877-bab0e564b8d5", "1520277739336-7bf67edfa768"],
};

/**
 * Alamat foto untuk satu tempat. Pilihannya ditentukan oleh id, sehingga tempat
 * yang sama selalu mendapat foto yang sama walau daftar sedang disaring.
 */
export function photoUrl(place: Place): string {
  const ids = PHOTO_IDS[place.roomType] ?? PHOTO_IDS["Kamar pribadi"];
  const sum = Number(place.id) || [...place.id].reduce((total, char) => total + char.charCodeAt(0), 0);
  return `https://images.unsplash.com/photo-${ids[sum % ids.length]}?auto=format&fit=crop&w=400&h=400&q=70`;
}
