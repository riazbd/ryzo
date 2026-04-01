import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

// Dynamic import for getReactNativePersistence since the export path varies by firebase version
let getReactNativePersistence: any;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  getReactNativePersistence = require('firebase/auth').getReactNativePersistence;
  if (!getReactNativePersistence) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    getReactNativePersistence = require('firebase/auth/react-native').getReactNativePersistence;
  }
} catch {
  getReactNativePersistence = null;
}

const extra = (Constants.expoConfig?.extra ?? {}) as Record<string, string>;

const firebaseConfig = {
  apiKey: extra.firebaseApiKey || 'demo-key',
  authDomain: extra.firebaseAuthDomain || `${extra.firebaseProjectId || 'demo'}.firebaseapp.com`,
  projectId: extra.firebaseProjectId || 'demo-project',
  storageBucket: extra.firebaseStorageBucket || `${extra.firebaseProjectId || 'demo'}.appspot.com`,
  messagingSenderId: extra.firebaseMessagingSenderId || '',
  appId: extra.firebaseAppId || '',
};

export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence ? getReactNativePersistence(AsyncStorage) : undefined,
});

export const db = initializeFirestore(app, {
  localCache: persistentLocalCache(),
});
