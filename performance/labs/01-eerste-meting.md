# Lab 1 · Je eerste meting

**Duur:** 30–45 minuten  
**Scenario's:** PERF01–PERF02

## Leerdoel en beginsituatie

Je leert wat een request, responstijd en statuscode zijn. Je meet eerst één verzoek, nog zonder belastingstest.

Een **virtuele gebruiker** (VU) is een door een tool gesimuleerde gebruiker. **Responstijd** is de tijd voor een verzoek; **doorvoer** is het aantal verzoeken per seconde. Een geslaagde statuscode bewijst nog niet dat de inhoud correct is.

## Voorbereiden

Werk vanuit de hoofdmap van deze repository. Gebruik alleen een lokale of expliciet voor jou aangewezen testomgeving, nooit de publieke demo.

1. Installeer de dependencies en start de app:

   ```bash
   nvm use
   npm install
   npm start
   ```

   Laat deze terminal open. Open een tweede terminal in dezelfde map voor de opdrachten.
2. Open `http://127.0.0.1:3000` in je browser. Wacht tot de app klaar is met opstarten.

## Opdrachten

1. **Verkennen · 10 min.** Open de productlijst in de browser. Welke gegevens verwacht je van een product?
2. **Meten · 10 min.** Voer in de tweede terminal uit:

   ```bash
   curl -sS -o /dev/null -w 'HTTP %{http_code}, totaal %{time_total} s\n' http://127.0.0.1:3000/api/Products
   ```

   `-o /dev/null` verbergt de inhoud; `-w` toont de status en totale tijd. Herhaal de meting vijf keer en noteer de waarden.
3. **Controleren · 10 min.** Bekijk nu de inhoud met:

   ```bash
   curl -sS http://127.0.0.1:3000/api/Products
   ```

   Controleer dat de respons JSON met een `data`-lijst bevat en dat je producten ziet. Test ook `/rest/products/search?q=juice`.
4. **Bespreken · 10 min.** Vergelijk je vijf tijden. Waarom is één meting geen goede basis voor een prestatiedoel? Een snelle respons kan bijvoorbeeld nog steeds verkeerde gegevens bevatten.

## Verwachte uitkomst en inleveren

De productlijst geeft HTTP 200 en JSON met producten. Lever je vijf gemeten tijden, de statuscode en twee observaties in. Noteer ook je Node-versie (`node --version`) en machine.

## Verdieping

Meet dezelfde route opnieuw nadat je de app even hebt gebruikt. Welke verschillen zie je? Een lagere waarde bewijst op zichzelf niet dat opwarming de oorzaak is.
