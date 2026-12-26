import http from 'k6/http'
import { check, sleep } from 'k6'

const users = Number(__ENV.PERF_VUS || '1')
const baseUrl = __ENV.PERF_BASE_URL || 'http://127.0.0.1:3000'
const p95Limit = Number(__ENV.PERF_P95_MS || '500')

export const options = {
  vus: users,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<' + p95Limit],
    http_req_failed: ['rate<0.01'],
    checks: ['rate==1']
  }
}

export function setup () {
  if (![1, 5].includes(users)) {
    throw new Error('Gebruik 1 of 5 virtuele gebruikers.')
  }
  if (!Number.isFinite(p95Limit) || p95Limit <= 0) {
    throw new Error('Gebruik een positieve p95-grens.')
  }
}

export default function () {
  const home = http.get(baseUrl + '/')
  check(home, { 'startpagina geeft HTTP 200': response => response.status === 200 })

  const products = http.get(baseUrl + '/api/Products')
  check(products, { 'productenlijst geeft HTTP 200': response => response.status === 200 })

  const search = http.get(baseUrl + '/rest/products/search?q=juice')
  check(search, { 'zoekopdracht geeft HTTP 200': response => response.status === 200 })

  sleep(1)
}
