// Kafé Kardemummas kassa. Det fungerar, men koden är en röra.
// Ditt jobb idag: göra den ren UTAN att ändra vad den gör. Testerna i tests.ts är ditt skyddsnät.
// De anropar bara de tre exporterade funktionerna nedan, så allt inuti får du bygga om.
// OBS: momssatserna och koderna är påhittade för övningen.

import type { KassaRad, Sokbar } from "./typer";
import { beraknaOrder } from "./order";

export { beraknaOrder };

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

export function sokRatter<T extends Sokbar>(m: T[], q: string, f?: string | null): T[] {
  const res: T[] = [];
  const qq = q.trim().toLowerCase();
  for (let i = 0; i < m.length; i++) {
    let ok = true;
    if (qq !== "") {
      if (m[i].namn.toLowerCase().indexOf(qq) === -1) {
        ok = false;
      }
    }
    if (f !== undefined && f !== "alla") {
      if (m[i].kategori !== f) {
        ok = false;
      }
    }
    if (ok) {
      res.push(m[i]);
    }
  }
  for (let a = 0; a < res.length; a++) {
    for (let b = a + 1; b < res.length; b++) {
      if (res[a].namn.localeCompare(res[b].namn, "sv") > 0) {
        const tmp = res[a];
        res[a] = res[b];
        res[b] = tmp;
      }
    }
  }
  return res;
}
