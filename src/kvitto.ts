import type { KassaRad } from "./typer";
import { beraknaOrder } from "./order";

let nr = 0;

export function nollstallKvittonummer(): void {
  nr = 0;
}

export function skapaKvitto(rader: KassaRad[], rabattkod: string): string {
  nr = nr + 1;
  const o = beraknaOrder(rader, rabattkod);
  let s = "KAFÉ KARDEMUMMA\n";
  s = s + "Kvitto nr " + (nr < 10 ? "00" + nr : nr < 100 ? "0" + nr : nr) + "\n";
  s = s + "----------------\n";
  for (let i = 0; i < o.rader.length; i++) {
    const a = o.rader[i].summa.toFixed(2).replace(".", ",");
    s = s + o.rader[i].namn + ": " + a + " kr\n";
  }
  s = s + "----------------\n";
  s = s + "Delsumma: " + o.delsumma.toFixed(2).replace(".", ",") + " kr\n";
  if (o.rabatt > 0) {
    s = s + "Rabatt: -" + o.rabatt.toFixed(2).replace(".", ",") + " kr\n";
  }
  s = s + "Varav moms: " + o.moms.toFixed(2).replace(".", ",") + " kr\n";
  s = s + "Att betala: " + o.total.toFixed(2).replace(".", ",") + " kr";
  return s;
}
