import { initializeApp, getApps } from 'firebase/app'
import {
  getAuth,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  connectAuthEmulator,
} from 'firebase/auth'
import { getFirestore, doc, getDoc, writeBatch, connectFirestoreEmulator } from 'firebase/firestore'
import type { Personal } from '~/types'
export async function cloud(
  config: { apiKey: string; projectId: string; appId: string; authDomain: string },
  emulate: boolean,
) {
  const name = (emulate ? 'emulator-' : 'cloud-') + config.projectId
  const existing = getApps().find((instance) => instance.name === name)
  const app = existing || initializeApp(config, name)
  const auth = getAuth(app),
    db = getFirestore(app)
  if (emulate && !existing) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }
  const collections = {
    profile: 'users',
    cart: 'carts',
    favorites: 'favorites',
    orders: 'orders',
    addresses: 'addresses',
    reviews: 'reviews',
  }
  const keys = Object.keys(collections) as (keyof Personal)[]
  await auth.authStateReady()
  return {
    current: () => auth.currentUser?.uid,
    async login(email: string, password: string, register: boolean) {
      const result = await (register ? createUserWithEmailAndPassword : signInWithEmailAndPassword)(
        auth,
        email,
        password,
      )
      return result.user.uid
    },
    async read(uid: string) {
      const docs = await Promise.all(keys.map((key) => getDoc(doc(db, collections[key], uid))))
      if (!docs[0].exists()) return undefined
      return Object.fromEntries(keys.map((k, i) => [k, docs[i].data()?.value ?? []])) as Personal
    },
    async save(data: Personal) {
      if (data.profile.uid !== auth.currentUser?.uid) throw Error('Oturum değişti.')
      const batch = writeBatch(db)
      for (const k of keys) batch.set(doc(db, collections[k], data.profile.uid), { value: data[k] })
      await batch.commit()
    },
    logout: () => signOut(auth),
    reset: (email: string) => sendPasswordResetEmail(auth, email),
  }
}
