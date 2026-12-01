import {
  MOMSFAKTOR_PRESENT,
  MOMSFAKTOR_REDUCERAD,
  MOMS_SATS_PRESENT,
  MOMS_SATS_REDUCERAD,
} from "./konstanter";

export function beraknaMoms(summa: number, kategori: string): number {
  if (kategori === "bakverk" || kategori === "lunch" || kategori === "dryck") {
    return summa * MOMS_SATS_REDUCERAD / MOMSFAKTOR_REDUCERAD;
  }
  return summa * MOMS_SATS_PRESENT / MOMSFAKTOR_PRESENT;
}
