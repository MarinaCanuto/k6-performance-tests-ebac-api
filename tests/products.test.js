import http from 'k6/http'
import { check, sleep } from 'k6'

export const options = {
  vus: 10,          // 10 usuários simultâneos
  duration: '15s',  // rodando por 15 segundos
}

export default function () {

  const res = http.get('http://localhost:3000/api/products')

  check(res, {
    'endpoint respondeu': (r) => r.status === 200 || r.status === 401,
    'tempo < 500ms': (r) => r.timings.duration < 500,
  })

  sleep(1)
}