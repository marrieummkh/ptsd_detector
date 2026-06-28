import { initializeApp, getApps, type FirebaseApp } from "firebase/app"
import { getFirestore, type Firestore } from "firebase/firestore"
import { getAuth, type Auth } from "firebase/auth"

let app: FirebaseApp | null = null
let db: Firestore | null = null
let auth: Auth | null = null
let isFirestoreEnabled = false

// Firestore config will be provided later via environment variables
// These NEXT_PUBLIC_* vars are safe to expose to the client.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

function hasValidConfig() {
  return (
    !!firebaseConfig.apiKey &&
    !!firebaseConfig.authDomain &&
    !!firebaseConfig.projectId &&
    !!firebaseConfig.appId
  )
}

// Initialize Firebase app & Firestore only when config is available
if (typeof window !== "undefined" && hasValidConfig()) {
  try {
    if (!getApps().length) {
      app = initializeApp(firebaseConfig)
    } else {
      app = getApps()[0]!
    }
    db = getFirestore(app)
    auth = getAuth(app)
    isFirestoreEnabled = true
  } catch (error) {
    console.warn("Failed to initialize Firebase/Firestore. Falling back to localStorage only.", error)
    app = null
    db = null
    auth = null
    isFirestoreEnabled = false
  }
} else {
  if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
    console.warn(
      "Firestore is not configured yet. Set NEXT_PUBLIC_FIREBASE_* env vars to enable Firestore. LocalStorage will be used for UI."
    )
  }
}

export { db, auth, isFirestoreEnabled }


