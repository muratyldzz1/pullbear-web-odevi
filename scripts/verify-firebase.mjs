import { initializeApp } from 'firebase/app'
import {
  getAuth,
  createUserWithEmailAndPassword,
  signOut,
  connectAuthEmulator,
  signInWithEmailAndPassword,
} from 'firebase/auth'
import {
  getFirestore,
  doc,
  getDoc,
  writeBatch,
  connectFirestoreEmulator,
  terminate,
} from 'firebase/firestore'
import { strict as assert } from 'node:assert'
import { readFileSync, existsSync } from 'node:fs'
const app = initializeApp({ projectId: 'demo-pullbear', apiKey: 'demo-only' })
const auth = getAuth(app),
  db = getFirestore(app)
connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
connectFirestoreEmulator(db, '127.0.0.1', 8080)
const email = 'demo@example.com',
  pass = 'Demo1234'
const { user } = await createUserWithEmailAndPassword(auth, email, pass).catch(() =>
  signInWithEmailAndPassword(auth, email, pass),
)
const { uid } = user
const pack = 'public/yerel/selection.json'
const source = existsSync(pack) ? pack : 'server-api/data/products.json'
const [product] = JSON.parse(readFileSync(source, 'utf8'))
assert.ok(product?.sizes?.length > 0 && product.price > 0)
const address = {
  id: 'demo',
  name: 'Deniz Örnek',
  title: 'Örnek ev',
  phone: '05000000000',
  city: 'İzmir',
  district: 'Konak',
  line: 'Deneme Mahallesi 2',
}
const order = {
  id: 'PB10001',
  address,
  date: '2026-10-12',
  items: [{ product, qty: 1, size: product.sizes[0] }],
  shipping: 'Standart teslimat',
  fee: 0,
  status: 'Teslim edildi',
  total: product.price,
}
const data = {
  users: { uid, email, name: 'Deniz Örnek' },
  orders: [order],
  addresses: [address],
  reviews: [],
  carts: [],
  favorites: [],
}
const batch = writeBatch(db)
for (const [name, value] of Object.entries(data)) batch.set(doc(db, name, uid), { value })
await batch.commit()
for (const [name, value] of Object.entries(data)) {
  const saved = await getDoc(doc(db, name, uid))
  assert.deepEqual(saved.data()?.value, value, name)
}
await signOut(auth)
await createUserWithEmailAndPassword(auth, 'test-' + Date.now() + '@example.com', pass)
await assert.rejects(getDoc(doc(db, 'orders', uid)), (e) => e.code === 'permission-denied')
const other = writeBatch(db)
other.set(doc(db, 'orders', uid), { value: [] })
await assert.rejects(other.commit(), (e) => e.code === 'permission-denied')
await signOut(auth)
await assert.rejects(getDoc(doc(db, 'users', uid)), (e) => e.code === 'permission-denied')
await signInWithEmailAndPassword(auth, email, pass)
assert.equal((await getDoc(doc(db, 'orders', uid))).data().value[0].id, 'PB10001')
await signOut(auth)
await terminate(db)
console.log('Test kullanıcısı, örnek sipariş, 6 koleksiyon ve üç erişim reddi doğrulandı.')
