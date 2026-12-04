import { FirebaseOptions } from 'firebase/app';

export const resolveFirebaseConfig = (): FirebaseOptions | null => {
  try {
    if (typeof __firebase_config !== 'undefined' && __firebase_config) {
      return JSON.parse(__firebase_config) as FirebaseOptions;
    }
    if (import.meta.env.VITE_FIREBASE_CONFIG) {
      return JSON.parse(import.meta.env.VITE_FIREBASE_CONFIG) as FirebaseOptions;
    }
    if (import.meta.env.VITE_FIREBASE_API_KEY && import.meta.env.VITE_FIREBASE_PROJECT_ID) {
      return {
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        appId: import.meta.env.VITE_FIREBASE_APP_ID,
      };
    }
  } catch (err) {
    console.error('Configuration Firebase invalide:', err);
  }
  return null;
};

export const isFirebaseConfigured = Boolean(resolveFirebaseConfig());

export const appId: string =
  typeof __app_id !== 'undefined' && __app_id
    ? __app_id
    : import.meta.env.VITE_APP_ID || 'duo-formation';
