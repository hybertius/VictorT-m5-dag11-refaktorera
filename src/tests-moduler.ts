import { assertEqual, test } from "./testlib";
import { avrunda } from "./avrunda";
import { beraknaMoms } from "./moms";
import { beraknaMangdrabatt, beraknaRabatt } from "./rabatt";
import { beraknaOrder } from "./order";
import { nollstallKvittonummer, skapaKvitto } from "./kvitto";
import { sokRatter } from "./sok";

test("avrunda: avrundar till två decimaler", () => {
  assertEqual(avrunda(3.4286), 3.43);
});

test("moms: avrundar inbyggd 12 % moms till 12 kr", () => {
  assertEqual(avrunda(beraknaMoms(112, "bakverk")), 12);
});

test("rabatt: mängdrabatt börjar vid gränsantalet", () => {
  assertEqual(beraknaMangdrabatt(330, 10), 16.5);
});

test("rabatt: VÄNNER ger rabatt vid exakt minsta delsumma", () => {
  assertEqual(beraknaRabatt(100, "VÄNNER"), 15);
});

test("order: beräknar rabatt och moms på en presentrad", () => {
  assertEqual(
    beraknaOrder([{ namn: "Presentkort", pris: 100, antal: 1, kategori: "present" }], "STUDENT"),
    {
      delsumma: 100,
      rabatt: 10,
      moms: 18,
      total: 90,
      rader: [{ namn: "Presentkort", summa: 100 }],
    },
  );
});

test("kvitto: numrering börjar på 001 och belopp har decimalcomma", () => {
  nollstallKvittonummer();
  const kvitto = skapaKvitto(
    [{ namn: "Bryggkaffe", pris: 32, antal: 1, kategori: "dryck" }],
    "",
  );
  assertEqual(kvitto.includes("Kvitto nr 001"), true);
  assertEqual(kvitto.includes("Bryggkaffe: 32,00 kr"), true);
});

const meny = [
  { id: 1, namn: "Äppelpaj", kategori: "bakverk" },
  { id: 2, namn: "Kardemummabulle", kategori: "bakverk" },
  { id: 3, namn: "Bryggkaffe", kategori: "dryck" },
];

test("sok: filtrerar kategori och sorterar svenska namn", () => {
  const namn = sokRatter(meny, "", "bakverk").map((rad) => rad.namn);
  assertEqual(namn, ["Kardemummabulle", "Äppelpaj"]);
});

test("sok: null-filter ger inga träffar med nuvarande beteende", () => {
  assertEqual(sokRatter(meny, "", null), []);
});
