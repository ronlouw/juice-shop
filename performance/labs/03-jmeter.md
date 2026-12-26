# Lab 3 · Performance meten met JMeter

**Duur:** 60–90 minuten  
**Scenario's:** PERF06–PERF08

## Leerdoel en beginsituatie

Je maakt kennis met de onderdelen van een JMeter-testplan, bouwt één verzoek en voert daarna het bestaande plan uit. Juice Shop draait lokaal; lab 1 is afgerond.

Installeer [Apache JMeter](https://jmeter.apache.org/download_jmeter.cgi) en een door die versie ondersteunde Java-runtime. Controleer met `jmeter --version` en `java -version`. Start de GUI met `jmeter` vanuit de repositoryhoofdmap.

Een **thread group** bepaalt onder andere het aantal gebruikers en herhalingen. Een **HTTP Request sampler** verstuurt een verzoek. Een **assertion** controleert de respons; een **timer** voegt wachttijd toe.

## Opdrachten

### 1. Bouw één verzoek in de GUI · 25 min.

1. Voeg onder Test Plan een Thread Group toe: rechtsklik op Test Plan → Add → Threads (Users) → Thread Group.
2. Stel 1 thread, een ramp-up van 1 seconde en 1 loop in. Ramp-up is de tijd waarin JMeter de threads start.
3. Voeg onder de Thread Group een HTTP Request toe: rechtsklik → Add → Sampler → HTTP Request. Vul protocol `http`, server `127.0.0.1`, poort `3000`, methode `GET` en pad `/api/Products` in.
4. Voeg onder het verzoek een Response Assertion toe: rechtsklik op het verzoek → Add → Assertions → Response Assertion. Selecteer responsecode, kies een exacte overeenkomst en voeg `200` als patroon toe.
5. Voeg onder de Thread Group een View Results Tree-listener toe via Add → Listener. Start met de groene startknop en bekijk de respons en het assertion-resultaat. Sla je plan op als `reports/eigen-plan.jmx` (maak `reports/` eerst aan).

**Verwacht:** één succesvolle sample met HTTP 200. View Results Tree is bedoeld om te debuggen, niet om tijdens een grote belastingstest alle reacties in de GUI te bewaren.

### 2. Lees het referentieplan · 10 min.

Open [het bestaande plan](../juice-shop.jmx). Zoek de drie requests, hun statusassertions, de thread group en de timer. De timer geldt voor elk request, niet één keer per volledige iteratie.

### 3. Voer non-GUI een korte test uit · 15 min.

Open een tweede terminal in de repositoryhoofdmap:

```bash
mkdir -p reports
jmeter -n -t performance/juice-shop.jmx -Jusers=1 -Jiterations=2 -l reports/lab-jmeter-kort.csv
```

Verwacht bij een geslaagde run zes samples: twee iteraties met elk drie requests. Bekijk de kolommen `label`, `elapsed`, `responseCode` en `success` in het CSV-bestand. Is iedere status 200 en iedere `success` gelijk aan `true`?

### 4. Maak een dashboard · 20 min.

Voer na de korte test een volledige run uit en gebruik nieuwe bestandsnamen:

```bash
jmeter -n -t performance/juice-shop.jmx -Jusers=1 -Jiterations=30 -l reports/lab-jmeter-1.csv -e -o reports/lab-jmeter-1-report
```

Open `reports/lab-jmeter-1-report/index.html`. Zoek aantallen, foutpercentage, doorvoer en het 95e percentiel. Het dashboard toont ook cijfers per requestlabel.

JMeter voegt samples toe aan een bestaand CSV-bestand en het dashboard vereist een lege of niet-bestaande uitvoermap. Gebruik bij een volgende run daarom nieuwe paden, zodat resultaten niet ongemerkt worden gecombineerd.

## Inleveren

Lever je eigen testplan, de korte CSV, het dashboard en drie observaties in. Leg uit waarom een response-assertion nodig is. `reports/` wordt door Git genegeerd; deel bestanden via de door je docent gekozen weg.

## Verdieping

Verander in je eigen plan tijdelijk de verwachte status naar een verkeerde waarde en controleer in View Results Tree dat de assertion faalt. Zet de verwachting daarna terug op 200.
