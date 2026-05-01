import http from 'k6/http'
import { check, sleep } from 'k6'

export const options = {
  vus: 5,          // 5 usuários simultâneos
  duration: '10s',  // rodando por 10 segundos
}

export default function () {

  const res = http.get('http://localhost:3000/api/customers')

  check(res, {
    'endpoint respondeu': (r) => r.status === 200 || r.status === 401,
    'tempo < 500ms': (r) => r.timings.duration < 500,
  })

  sleep(1)
}