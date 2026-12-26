#!/usr/bin/env bash
set -euo pipefail

mkdir -p reports
users="${PERF_VUS:-1}"
jmeter -n -t performance/juice-shop.jmx \
  -Jhost=127.0.0.1 -Jport=3000 -Jusers="${users}" -Jiterations=30 \
  -l "reports/jmeter-${users}-vus.csv" \
  -e -o "reports/jmeter-${users}-vus-report"
