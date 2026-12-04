import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, signInAnonymously } from 'firebase/auth';
import { getFirestore, Firestore, collection, addDoc } from 'firebase/firestore';
import { appId, isFirebaseConfigured, resolveFirebaseConfig } from './firebaseConfig';

const firebaseConfig = resolveFirebaseConfig();

export const firebaseApp: FirebaseApp | null = firebaseConfig
  ? getApps()[0] ?? initializeApp(firebaseConfig)
  : null;

export const auth: Auth | null = firebaseApp ? getAuth(firebaseApp) : null;
export const db: Firestore | null = firebaseApp ? getFirestore(firebaseApp) : null;

export { appId, isFirebaseConfigured };

/**
 * Garantit qu'une session Firebase existe avant une soumission publique
 * sans créer de session anonyme inutile à la simple visite du site.
 */
export const ensurePublicAuthSession = async (): Promise<void> => {
  if (!auth) return;
  if (!auth.currentUser) {
    await signInAnonymously(auth);
  }
};

export const addPublicDocument = async (
  collectionName: 'inscriptions_devis' | 'messages',
  data: Record<string, unknown>
): Promise<void> => {
  if (!db) throw new Error('Firestore non configuré');
  await ensurePublicAuthSession();
  const colRef = collection(db, 'artifacts', appId, 'public', 'data', collectionName);
  await addDoc(colRef, data);
};
