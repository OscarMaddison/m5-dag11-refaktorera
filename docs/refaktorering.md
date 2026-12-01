# Refaktorering av kassan

## 1. Kodlukter jag hittade
Skriv minst åtta. En kodlukt är något som gör koden svår att läsa, ändra eller testa (till exempel dåliga namn, duplicering, långa funktioner, magiska tal, gammal `var`, `==` istället för `===`, global state).

| Var (rad) | Lukt | Varför det är ett problem |
|---|---|---|
| 8 | global variabel | hotar funktionerna idempotens |
| 8, 15-18, 56, 60, 72-73, 77, 91-92, 94, 112 | var |  var är opålitligt |
| 8, 14-18, 60, 70, 72-73, 77, 90-92, 112 | otydlig variabel |  är svårt att tyda |
| 8, 15-18, 56, 60, 72-73, 77, 92, 94, 112 | variabeltyp saknas |  kan leda till buggar |
| 14-88 | lång funktion |  otydligt |
| 19, 76, 93, 109-110 | for-loop med index | finns enklare sätt nu |
| 28-42 | djup nästling | onödigt komplicerat |
| 22-23, 27, 30, 33, 36, 38, 46, 48-49 | magiska tal | inflexibelt |
| 26-39, 43, 62-65, 77-78, 81, 83, 85-86 | repetitiv kod | blir enklare att hantera genom delade funktioner |
| 26, 29, 32, 35, 45, 47, 57, 96 | == | kan ändra datatyper |
| 74-75, 78, 80-81, 83, 86-87 | + i string | ${} är tydligare |

## 2. Min plan för moduler
Vilka moduler vill jag ha, och vad ansvarar varje för? (Plan FÖRE du kodar.)
pis.ts som tar hand om priserna, moms.ts som beräknar momsen, rabatt.ts som har hand om rabatterna, och meny.ts som fixar menyn.

| Modul | Ansvar |
|---|---|
| | |

## 3. Det jag valde bort
Vilka förbättringar övervägde jag men valde bort, och varför?


## 4. Stegen jag tog
Ett steg per rad. Efter varje steg: testerna gröna? commit-meddelande?

| Steg | Testerna gröna? | Commit |
|---|---|---|
| | | |

## 5. Före och efter
- Längsta funktionen före (rader): 55
- Längsta funktionen efter (rader):
- Antal magiska tal före / efter: 27 (om 0 inte räknas)
- Fick jag ändra något i testerna? (Svaret ska vara nej.)

## 6. Reflektion
Vad var svårast? Vad blev bättre? Vad skulle jag göra annorlunda?

