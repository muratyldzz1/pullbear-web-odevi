import { strict as assert } from 'node:assert'
import { once } from 'node:events'
import { app } from '../server-api/app.ts'
const server = app.listen(0, '127.0.0.1')
await once(server, 'listening')
try {
  const base = 'http://127.0.0.1:' + server.address().port
  const get = async (path, status = 200) => {
    const res = await fetch(base + path, { headers: { Origin: 'http://127.0.0.1:3000' } })
    assert.equal(res.status, status, path)
    assert.equal(res.headers.get('access-control-allow-origin'), 'http://127.0.0.1:3000')
    return res.json()
  }
  for (const path of [
    '/health',
    '/catalog',
    '/categories',
    '/brands',
    '/campaigns',
    '/banners',
    '/stores',
    '/suggestions?q=jean',
    '/products/1001',
    '/products/1001/similar',
    '/brands/stwd',
    '/campaigns/party',
  ]) {
    const data = await get(path)
    assert.ok(Object.keys(data).length, path)
  }
  for (const path of ['/products', '/search']) {
    const page = await get(path + '?q=jean&gender=kadin&limit=2&page=2&sort=desc')
    assert.equal(page.page, 2)
    assert.equal(page.items.length, 2)
    assert.ok(
      page.items.every((p) => p.gender === 'kadin') && page.items[0].price >= page.items[1].price,
    )
  }
  for (const path of ['/products?page=-2', '/products?sort=xyz', '/search?q=a&q=b']) {
    assert.equal((await get(path, 400)).code, 'BAD_QUERY')
  }
  for (const path of ['/products/0', '/brands/yok', '/campaigns/yok', '/yok']) {
    assert.equal((await get(path, 404)).code, 'NOT_FOUND')
  }
  console.log('14 GET rotası, arama, sıralama, sayfalama, CORS ve hata yanıtları doğrulandı.')
} finally {
  server.close()
}
