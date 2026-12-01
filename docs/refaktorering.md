# Refaktorering av kassan

## 1. Kodlukter jag hittade

Skriv minst åtta. En kodlukt är något som gör koden svår att läsa, ändra eller testa (till exempel dåliga namn, duplicering, långa funktioner, magiska tal, gammal `var`, `==` istället för `===`, global state).

Tabellen nedan samlar kodlukter med rad, typ av lukt och förklaring till varför de är problematiska.

| Var (rad) | Lukt | Varför det är ett problem |
|---|---|---|
| 8 | Global state: `nr` | Kvittonumret ändras mellan anrop, så funktionens resultat beror på tidigare körningar och tester behöver nollställa tillståndet. |
| 15-18 | Otydliga namn: `d`, `m`, `rab`, `rader2` | Förkortningarna gör det svårare att förstå vad värdena betyder när funktionen läses eller ändras. |
| 8, 15-21, 72-112 | `var` används genomgående | `var` har funktionsscope och kan göra det svårare att se var variabler gäller; `const` och `let` uttrycker avsikten tydligare. |
| 26-57, 95-101 | Lösa jämförelser med `==` och `!=` | Typkonvertering kan ge oväntade jämförelser; strikt jämförelse visar tydligare att värdena ska ha samma typ. |
| 23, 27, 30, 48-49, 74 | Magiska tal för regler och gränser | Procentsatser, mängdgräns, rabattgräns och nollutfyllnad ligger direkt i logiken och blir svåra att hitta och ändra konsekvent. |
| 26-40 | Djup kedja av nästlade `if`-satser | Momslogiken är svårare att följa än en tydlig regel per kategori, och flera grenar räknar samma skattesats. |
| 30, 33, 36 | Upprepad beräkning av 12 % moms | Samma formel upprepas för bakverk, lunch och dryck; ändringar kan behöva göras på flera ställen. |
| 43, 62-65 | Upprepad avrundningsformel | `Math.round(... * 100) / 100` finns på flera ställen, så en ändring riskerar att bli inkonsekvent. |
| 77, 81, 83, 85-86 | Upprepad kvittoformatering | Varje belopp formateras med samma `toFixed` och decimalteckenlogik, vilket gör kvittot mer omständligt att ändra. |
| 91-114 | Sökfunktionen både filtrerar och sorterar | Två olika ansvar ligger i samma funktion, vilket gör det svårare att ändra eller testa dem var för sig. |
| 109-114 | Manuell sortering med nästlade loopar | Den handskrivna sorteringen tar O(n²) jämförelser och gör funktionen längre än nödvändigt. |

## 2. Min plan för moduler

Vilka moduler vill jag ha, och vad ansvarar varje för? (Plan FÖRE du kodar.)

Tabellen nedan listar de planerade modulerna och beskriver ansvaret för var och en.

| Modul | Ansvar |
|---|---|
| `konstanter.ts` | Samlar momssatser, mängdrabattens procentsats och gräns samt rabattkoder och deras regler. |
| `avrunda.ts` | Samlar avrundning till två decimaler så samma pengaregel används överallt. |
| `moms.ts` | Bestämmer momssats utifrån kategori och räknar ut moms som ingår i priset. |
| `rabatt.ts` | Räknar mängdrabatt per orderrad och rabatt från rabattkod. |
| `order.ts` | Samordnar radbelopp, delsumma, rabatt och moms och bygger resultatet av typen `Order`. |
| `kvitto.ts` | Skapar kvittotexten, formaterar belopp och äger kvittonumret samt nollställningen. |
| `sok.ts` | Söker i namn, filtrerar på kategori och sorterar träffarna enligt svensk ordning. |
| `kassa.ts` | Är en kort fasad som re-exporterar de fyra befintliga funktionerna så tester och anrop fortsätter fungera. |

## 3. Det jag valde bort

Vilka förbättringar övervägde jag men valde bort, och varför?

## 4. Stegen jag tog

Ett steg per rad. Efter varje steg: testerna gröna? commit-meddelande?

Tabellen nedan sammanfattar varje arbetssteg, testernas status och tillhörande commit-meddelande.

| Steg | Testerna gröna? | Commit |
|---|---|---|
| | | |

## 5. Före och efter

- Längsta funktionen före (rader):
- Längsta funktionen efter (rader):
- Antal magiska tal före / efter:
- Fick jag ändra något i testerna? (Svaret ska vara nej.)

## 6. Reflektion

Vad var svårast? Vad blev bättre? Vad skulle jag göra annorlunda?
