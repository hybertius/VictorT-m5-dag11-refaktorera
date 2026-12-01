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
| 109-114 | Manuell sortering med nästlade loopar | Den handskrivna sorteringen tar O(n²) jämförelser (antalet jämförelser kan växa ungefär med kvadraten på antalet objekt) och gör funktionen längre än nödvändigt. |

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
| `kassa.ts` | Är en enkel modul som återexporterar de fyra befintliga funktionerna så tester och anrop fortsätter fungera. |

## 3. Det jag valde bort

Vilka förbättringar övervägde jag men valde bort, och varför?

Jag ändrade inte det befintliga beteendet för `sokRatter` när filtret är `null`: det ger inga träffar, medan `undefined` betyder alla kategorier. Jag lade till ett test för beteendet i stället, så det kan diskuteras utan att ändras mitt under refaktoreringen.

## 4. Stegen jag tog

Ett steg per rad. Efter varje steg: testerna gröna? commit-meddelande?

Tabellen nedan sammanfattar varje arbetssteg, testernas status och tillhörande commit-meddelande.

| Steg | Testerna gröna? | Commit |
|---|---|---|
| Baslinje: skyddstesterna före ändringar | Ja, 34/34 | `7fc7f5c` |
| Bytte `var` till `let`/`const` | Ja, 34/34 | `2f2f3ff` |
| Bytte lösa jämförelser till strikta | Ja, 34/34 | `3708460` |
| Förtydligade `r`, `k` och `d` | Ja, 34/34 | `67c54fe` |
| Samlade momssatser och faktorer | Ja, 34/34 | `d4dff2e` |
| Namngav mängdrabattens antalsgräns | Ja, 34/34 | `ad12b50` |
| Namngav mängdrabattens procentsats | Ja, 34/34 | `1f48e2a` |
| Namngav studentkoden | Ja, 34/34 | `04d6aa7` |
| Samlade student- och vänskapsrabattens regler | Ja, 34/34 | `4fc6898` |
| Namngav vänskapsrabattens minsta delsumma | Ja, 34/34 | `b70918f` |
| Bröt ut avrundning till `avrunda.ts` | Ja, 34/34 | `967c572` |
| Bröt ut momsberäkning till `moms.ts` | Ja, 34/34 | `81d050b` |
| Bröt ut rabattregler till `rabatt.ts` | Ja, 34/34 | `92f8585` |
| Bröt ut orderberäkning till `order.ts` | Ja, 34/34 | `6226d92` |
| Bröt ut kvitto och sökning; gjorde `kassa.ts` till fasad | Ja, 34/34 | `7fb3b31` |
| Lade till tester för moduler och ett extra fall | Ja, 42/42 | `61ad2dc` |

## 5. Före och efter

- Längsta funktionen före: 55 rader (`beraknaOrder`).
- Längsta funktionen efter: 30 rader (`sokRatter`).
- Magiska affärsregelvärden före / efter: 15 förekomster / 0 hårdkodade förekomster i logiken. Upprepade satser räknades separat.
- Räkningen ovan gäller moms- och rabattregler. Avrundningsfaktorn `100`, kvittots decimalprecision `2` och nollutfyllnadens gränser `10`/`100` samt sökningens särskilda markörvärde `-1`, som anger att ingen träff hittades, finns fortfarande kvar som lokala implementeringsvärden.
- Fick jag ändra något i skyddstesterna? Nej. `src/tests.ts` är oförändrad; de nya modultesterna finns i `src/tests-moduler.ts`.

## 6. Reflektion
	
Vad var svårast? Vad blev bättre? Vad skulle jag göra annorlunda?

Utkast att anpassa efter min egen upplevelse:

Det svåraste var att flytta logiken utan att ändra beteendet, särskilt att bevara räkneordningen i moms- och rabattberäkningarna. Skyddstesterna gjorde det möjligt att kontrollera varje steg. Ansvaren blev tydligare när avrundning, moms, rabatt, order, kvitto och sökning fick egna moduler. Om jag gjorde om uppgiften skulle jag skriva modultester i samband med att varje modul bröts ut, i stället för att vänta till steg 7. Ett extra fall jag hittade var att `sokRatter` med `null` som filter ger en tom lista, medan `undefined` betyder alla kategorier. Jag ändrade inte beteendet utan lade till ett test för att göra det synligt.
