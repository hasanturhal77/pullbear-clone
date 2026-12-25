import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  const firebaseConfig = {
    apiKey: config.public.firebaseApiKey || '',
    authDomain: config.public.firebaseAuthDomain || '',
    projectId: config.public.firebaseProjectId || '',
    storageBucket: config.public.firebaseStorageBucket || '',
    messagingSenderId: config.public.firebaseMessagingSenderId || '',
    appId: config.public.firebaseAppId || ''
  }

  let app: FirebaseApp | null = null
  let auth: Auth | null = null
  let db: Firestore | null = null

  if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    app = getApps().length ? getApps()[0]! : initializeApp(firebaseConfig)
    auth = getAuth(app)
    db = getFirestore(app)
  }

  return {
    provide: {
      firebaseApp: app,
      firebaseAuth: auth,
      firebaseDb: db
    }
  }
})