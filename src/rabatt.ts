import {
  MANGDRABATT_ANTALSGRANS,
  MANGDRABATT_SATS,
  RABATT_STUDENT_SATS,
  RABATTKOD_STUDENT,
  RABATTKOD_VANNER,
  RABATT_VANNER_MINSTA_DELSUMMA,
  RABATT_VANNER_SATS,
} from "./konstanter";

export function beraknaMangdrabatt(radSumma: number, antal: number): number {
  if (antal >= MANGDRABATT_ANTALSGRANS) {
    return radSumma * MANGDRABATT_SATS;
  }
  return 0;
}

export function beraknaRabatt(delsumma: number, rabattkod: string): number {
  if (rabattkod === RABATTKOD_STUDENT) {
    return delsumma * RABATT_STUDENT_SATS;
  }
  if (rabattkod === RABATTKOD_VANNER && delsumma >= RABATT_VANNER_MINSTA_DELSUMMA) {
    return delsumma * RABATT_VANNER_SATS;
  }
  return 0;
}
