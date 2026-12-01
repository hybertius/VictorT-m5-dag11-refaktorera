import type { KassaRad, Order } from "./typer";
import { avrunda } from "./avrunda";
import { beraknaMoms } from "./moms";
import { beraknaMangdrabatt, beraknaRabatt } from "./rabatt";

export function beraknaOrder(rader: KassaRad[], rabattkod: string): Order {
  let delsumma = 0;
  let m = 0;
  const rader2: { namn: string; summa: number }[] = [];
  for (let i = 0; i < rader.length; i++) {
    const x = rader[i];
    const radSumma = x.pris * x.antal;
    const s = radSumma - beraknaMangdrabatt(radSumma, x.antal);
    delsumma = delsumma + s;
    m = m + beraknaMoms(s, x.kategori);
    rader2.push({ namn: x.namn, summa: avrunda(s) });
  }
  const rab = beraknaRabatt(delsumma, rabattkod);
  let ratt = m - m * (rab / delsumma);
  if (delsumma === 0) {
    ratt = 0;
  }
  const t = delsumma - rab;
  return {
    delsumma: avrunda(delsumma),
    rabatt: avrunda(rab),
    moms: avrunda(ratt),
    total: avrunda(t),
    rader: rader2,
  };
}
