import { useCallback, useEffect, useState } from 'react';
import { CATALOGUE_DATA } from '../data/catalogue';
import { DEFAULT_GALLERY_PHOTOS } from '../data/gallery';
import { fetchPublicGallery, fetchPublicPrograms } from '../lib/apiClient';
import { isMysqlApiConfigured } from '../lib/apiConfig';
import { appId, isFirebaseConfigured } from '../lib/firebaseConfig';
import { LOCAL_STORAGE_KEYS, readLocalCatalogue } from '../lib/storage';
import { GalleryPhoto, ProgramItem } from '../types';

export const SITE_CONTENT_UPDATED_EVENT = 'duo-site-content-updated';

export const notifySiteContentUpdated = (): void => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SITE_CONTENT_UPDATED_EVENT));
  }
};

const withOrderDefaults = (items: ProgramItem[]): ProgramItem[] =>
  items.map((item, idx) => ({
    ...item,
    order: typeof item.order === 'number' ? item.order : idx,
  }));

export const useSiteContent = () => {
  const [programs, setPrograms] = useState<ProgramItem[]>(() =>
    isMysqlApiConfigured || isFirebaseConfigured
      ? withOrderDefaults(CATALOGUE_DATA)
      : withOrderDefaults(readLocalCatalogue<ProgramItem>(LOCAL_STORAGE_KEYS.catalogue, CATALOGUE_DATA))
  );

  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>(() =>
    isMysqlApiConfigured || isFirebaseConfigured
      ? DEFAULT_GALLERY_PHOTOS
      : readLocalCatalogue<GalleryPhoto>(LOCAL_STORAGE_KEYS.gallery, DEFAULT_GALLERY_PHOTOS)
  );

  const refreshLocal = useCallback(() => {
    if (isMysqlApiConfigured || isFirebaseConfigured) return;
    const localPrograms = readLocalCatalogue<ProgramItem>(LOCAL_STORAGE_KEYS.catalogue, CATALOGUE_DATA);
    setPrograms(withOrderDefaults(localPrograms).sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));

    const localPhotos = readLocalCatalogue<GalleryPhoto>(
      LOCAL_STORAGE_KEYS.gallery,
      DEFAULT_GALLERY_PHOTOS
    );
    localPhotos.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    setGalleryPhotos(localPhotos);
  }, []);

  const refreshMysql = useCallback(async () => {
    if (!isMysqlApiConfigured) return;
    try {
      const [remotePrograms, remotePhotos] = await Promise.all([
        fetchPublicPrograms(),
        fetchPublicGallery(),
      ]);
      if (Array.isArray(remotePrograms) && remotePrograms.length > 0) {
        setPrograms(withOrderDefaults(remotePrograms).sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
      }
      if (Array.isArray(remotePhotos) && remotePhotos.length > 0) {
        setGalleryPhotos(remotePhotos);
      } else {
        setGalleryPhotos(DEFAULT_GALLERY_PHOTOS);
      }
    } catch (err) {
      console.error('Erreur lecture contenu MySQL API:', err);
    }
  }, []);

  useEffect(() => {
    if (isMysqlApiConfigured) {
      refreshMysql();
      const onUpdate = () => {
        refreshMysql();
      };
      window.addEventListener(SITE_CONTENT_UPDATED_EVENT, onUpdate);
      return () => {
        window.removeEventListener(SITE_CONTENT_UPDATED_EVENT, onUpdate);
      };
    }

    if (!isFirebaseConfigured) {
      refreshLocal();
      const onUpdate = () => refreshLocal();
      window.addEventListener(SITE_CONTENT_UPDATED_EVENT, onUpdate);
      window.addEventListener('storage', onUpdate);
      return () => {
        window.removeEventListener(SITE_CONTENT_UPDATED_EVENT, onUpdate);
        window.removeEventListener('storage', onUpdate);
      };
    }

    let unsubPrograms: (() => void) | undefined;
    let unsubGallery: (() => void) | undefined;
    let cancelled = false;

    const initRealtime = async () => {
      try {
        const [{ db }, { collection, onSnapshot }] = await Promise.all([
          import('../lib/firebase'),
          import('firebase/firestore'),
        ]);
        if (!db || cancelled) return;

        const progRef = collection(db, 'artifacts', appId, 'public', 'data', 'catalogue_programs');
        unsubPrograms = onSnapshot(
          progRef,
          (snap) => {
            if (snap.empty) {
              setPrograms(withOrderDefaults(CATALOGUE_DATA));
              return;
            }
            const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as ProgramItem[];
            list.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
            setPrograms(list);
          },
          (err) => {
            console.error('Erreur lecture catalogue Firestore:', err);
          }
        );

        const galRef = collection(db, 'artifacts', appId, 'public', 'data', 'gallery_photos');
        unsubGallery = onSnapshot(
          galRef,
          (snap) => {
            if (snap.empty) {
              setGalleryPhotos(DEFAULT_GALLERY_PHOTOS);
              return;
            }
            const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as GalleryPhoto[];
            list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            setGalleryPhotos(list);
          },
          (err) => {
            console.error('Erreur lecture galerie Firestore:', err);
          }
        );
      } catch (err) {
        console.error('Erreur initialisation contenu temps réel:', err);
      }
    };

    initRealtime();

    return () => {
      cancelled = true;
      unsubPrograms?.();
      unsubGallery?.();
    };
  }, [refreshLocal, refreshMysql]);

  return { programs, galleryPhotos };
};
