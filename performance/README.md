# Performance-testen

De performance-suite meet dezelfde publieke Juice Shop-endpoints met k6 en Apache JMeter:

- `/` — startpagina
- `/api/Products` — productlijst
- `/rest/products/search?q=juice` — productzoekopdracht

De voorbeelden hieronder schrijven resultaten naar `reports/`, dat niet wordt gecommit.

## Beginnerslabs

Volg deze labs op volgorde. Ze bouwen op van één HTTP-request naar een vergelijking met k6 en JMeter:

Open ook de [presentatieslides](slides/performance-training.html) in je browser. Navigeer met de knoppen of pijltjestoetsen; via de afdrukfunctie kun je de slides als PDF opslaan.
De slides gebruiken de Squerist-huisstijl en laden het logo en lettertype Poppins lokaal uit `slides/`.

1. [Je eerste meting](labs/01-eerste-meting.md)
2. [Van één request naar k6](labs/02-k6.md)
3. [Performance meten met JMeter](labs/03-jmeter.md)
4. [Resultaten vergelijken en uitleggen](labs/04-vergelijken.md)

## Vereisten

1. Gebruik Node 26, bijvoorbeeld via `nvm use`.
2. Installeer de projectdependencies met `npm install`.
3. Start Juice Shop:

   ```bash
   npm start
   ```

4. Controleer dat `http://127.0.0.1:3000` bereikbaar is.

k6 en JMeter moeten lokaal beschikbaar zijn voor handmatige runs. In GitHub Actions worden beide tools als container uitgevoerd.

## k6

Voer één baseline uit met 1 gebruiker:

```bash
mkdir -p reports
k6 run --summary-export=reports/k6-1-vus.json performance/k6.js
```

Dit schrijft `reports/k6-1-vus.json` en draait 30 seconden.

Voer een vergelijking uit met 5 gebruikers:

```bash
PERF_VUS=5 k6 run --summary-export=reports/k6-5-vus.json performance/k6.js
```

Om bewust een gefaalde threshold-run te demonstreren:

```bash
PERF_P95_MS=0.01 k6 run --summary-export=reports/k6-rood.json performance/k6.js
```

Een overschreden drempel geeft een niet-nul exitcode. Bevestig dat de rode run daadwerkelijk faalt.

### k6-drempels

- Standaard p95-grens: 500 ms
- Toegestaan HTTP-foutpercentage: minder dan 1%
- Geslaagde checks: 100%
- Standaard gebruikers: 1
- Ondersteunde gebruikerswaarden: 1 en 5
- Runtijd: 30 seconden

## JMeter

Voer 30 iteraties uit met 1 gebruiker:

```bash
mkdir -p reports
jmeter -n -t performance/juice-shop.jmx -Jusers=1 -Jiterations=30 -l reports/jmeter-1-vus.csv -e -o reports/jmeter-1-vus-report
```

Vergelijk dit met 5 gebruikers:

```bash
jmeter -n -t performance/juice-shop.jmx -Jusers=5 -Jiterations=30 -l reports/jmeter-5-vus.csv -e -o reports/jmeter-5-vus-report
```

JMeter schrijft:

- `reports/jmeter-<gebruikers>-vus.csv` — ruwe requestresultaten
- `reports/jmeter-<gebruikers>-vus-report/` — HTML-dashboard

Elke iteratie maakt drie requests: startpagina, productlijst en productzoekopdracht. De HTTP-response moet status 200 zijn.
Het plan heeft geen automatische p95-drempel; controleer fouten en responstijden in het rapport. Gebruik nieuwe CSV- en
dashboardpaden voor een volgende run: JMeter kan anders resultaten aan een bestaande CSV toevoegen en vereist een lege dashboardmap.

## Uitvoer beoordelen

Vergelijk minimaal:

| Run | Gebruikers | p95 in ms | HTTP-fouten | Requests/s | Drempelstatus |
| --- | --- | --- | --- | --- | --- |
| k6 baseline | 1 | ... | ... | ... | ... |
| k6 vergelijking | 5 | ... | ... | ... | ... |
| k6 rode drempel | 1 | ... | ... | ... | ... |
| JMeter baseline | 1 | ... | ... | ... | ... |
| JMeter vergelijking | 5 | ... | ... | ... | ... |

Noteer steeds de gebruikte machine, de Node-versie en of de app na een opwarmrun werd gemeten. Een lokaal HTTP-resultaat meet serverrespons en doorvoer; het zegt niets over een afzonderlijke browsermaatstaf zoals Largest Contentful Paint.

k6 meet gedurende 30 seconden en pauzeert na elke reeks van drie requests. JMeter voert 30 iteraties per gebruiker uit,
met een ramp-up van vijf seconden en een timer vóór elk request. De belastingsprofielen zijn dus niet gelijk; vergelijk
de resultaten van de tools niet rechtstreeks als benchmark.
