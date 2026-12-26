# Lab 4 · Resultaten vergelijken en uitleggen

**Duur:** 45–60 minuten  
**Scenario's:** PERF09–PERF10

## Leerdoel en beginsituatie

Je voert een vergelijking uit met één en vijf gebruikers en leert conclusies met beperkingen formuleren. Rond eerst labs 1–3 af en laat Juice Shop lokaal draaien. Voer de metingen achter elkaar uit, niet tegelijk.

## Opdrachten

### 1. Meet met JMeter · 15–25 min.

Gebruik nieuwe uitvoerbestanden; onderstaande commando's draaien telkens 30 iteraties **per gebruiker**. De ramp-up is 5 seconden.

```bash
mkdir -p reports
jmeter -n -t performance/juice-shop.jmx -Jusers=1 -Jiterations=30 -l reports/lab-vergelijk-1.csv -e -o reports/lab-vergelijk-1-report
jmeter -n -t performance/juice-shop.jmx -Jusers=5 -Jiterations=30 -l reports/lab-vergelijk-5.csv -e -o reports/lab-vergelijk-5-report
```

Bij volledig uitgevoerde runs verwacht je respectievelijk 90 en 450 samples: drie requests per iteratie. Controleer het daadwerkelijke aantal en het foutpercentage in beide dashboards.

### 2. Vul het meetformulier in · 10 min.

Gebruik de k6-resultaten uit lab 2 en de JMeter-dashboards uit deze opdracht:

| Tool | Gebruikers | p95 (ms) | Fouten (%) | Requests/s | Aantal requests |
| --- | ---: | ---: | ---: | ---: | ---: |
| k6 | 1 | … | … | … | … |
| k6 | 5 | … | … | … | … |
| JMeter | 1 | … | … | … | … |
| JMeter | 5 | … | … | … | … |

Controleer bij JMeter de foutieve samples expliciet in CSV of dashboard. Het JMeter-plan controleert HTTP 200, maar heeft geen automatische p95-drempel; een geslaagd proces betekent niet dat alle samples aan een prestatiedoel voldoen.

### 3. Analyseer eerlijk · 15 min.

1. Wat verandert er binnen dezelfde tool tussen één en vijf gebruikers? Bespreek p95, fouten én doorvoer.
2. k6 draait 30 seconden en pauzeert één seconde **na drie requests**. JMeter draait 30 iteraties per gebruiker, start gebruikers geleidelijk en pauzeert circa één seconde **vóór elk request**. Waarom kun je de absolute resultaten van de tools hierdoor niet als een gelijkwaardige benchmark vergelijken?
3. De resultaten kunnen veranderen door machinebelasting, opwarming en andere processen. Noteer je omgeving en één mogelijke verstorende factor.
4. Noem één vervolgstap voor een eerlijkere vergelijking: maak bijvoorbeeld eerst duur, ramp-up, pauzes, endpoints en aantallen gebruikers gelijk, en herhaal de metingen. Wijzig hiervoor zo nodig een **kopie** van het testplan, niet de referentie.

## Inleveren

Lever het ingevulde meetformulier, de JMeter-CSV's en dashboards en een conclusie van maximaal vijf zinnen in. Benoem expliciet de verschillende belastingsprofielen en de afwezigheid van een JMeter-p95-threshold. Deel rapporten buiten Git; `reports/` is genegeerd.

## Verdieping

Herhaal een meting na opwarming en vergelijk de spreiding. Een HTTP-meting meet geen volledige browserervaring; noem een browsermaatstaf die je aanvullend zou meten, zoals Largest Contentful Paint.
