// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'
import { getStorage, connectStorageEmulator } from 'firebase/storage'
import { getAnalytics } from 'firebase/analytics'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCIae3w2t3GoOotrWiJ0fkrI9ENblvRqmU',
  authDomain: 'joher-div.firebaseapp.com',
  projectId: 'joher-div',
  storageBucket: 'joher-div.firebasestorage.app',
  messagingSenderId: '763787047429',
  appId: '1:763787047429:web:17bc210ce2233d13b7a26c'
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app)

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app)

// Initialize Analytics (optional)
export const analytics =
  typeof window !== 'undefined' ? getAnalytics(app) : null

// Connect to emulators in development
if (process.env.NODE_ENV === 'development' && !import.meta.env.PROD) {
  try {
    // Connect to Auth emulator
    connectAuthEmulator(auth, 'http://localhost:9099', {
      disableWarnings: true
    })
  } catch (error) {
    // Emulator already connected or not available
    console.log('Auth emulator connection skipped:', error)
  }

  try {
    // Connect to Firestore emulator
    connectFirestoreEmulator(db, 'localhost', 8080)
  } catch (error) {
    // Emulator already connected or not available
    console.log('Firestore emulator connection skipped:', error)
  }

  try {
    // Connect to Storage emulator
    connectStorageEmulator(storage, 'localhost', 9199)
  } catch (error) {
    // Emulator already connected or not available
    console.log('Storage emulator connection skipped:', error)
  }
}

export function classNames(...classes: unknown[]): string {
  return classes.filter(Boolean).join(' ')
}
