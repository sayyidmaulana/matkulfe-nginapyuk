const rupiah = new Intl.NumberFormat("id-ID");

/** 95000 -> "Rp95.000" */
export const formatRupiah = (value: number): string => `Rp${rupiah.format(value)}`;

/** 4.8 -> "4,8" */
export const formatRating = (value: number): string => value.toFixed(1).replace(".", ",");
