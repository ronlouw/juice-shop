#!/usr/bin/env bash
set -euo pipefail

mkdir -p reports
PERF_VUS="${PERF_VUS:-1}" \
PERF_P95_MS="${PERF_P95_MS:-500}" \
k6 run --summary-export "reports/k6-${PERF_VUS}-vus.json" performance/k6.js
