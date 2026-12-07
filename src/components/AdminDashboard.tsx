import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Calendar,
  Camera,
  Check,
  Download,
  Edit3,
  FileText,
  ImagePlus,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { CATALOGUE_DATA } from '../data/catalogue';
import { DEFAULT_GALLERY_PHOTOS } from '../data/gallery';
import { notifySiteContentUpdated } from '../hooks/useSiteContent';
import {
  adminAddGalleryPhotoApi,
  adminDeleteGalleryPhotoApi,
  adminDeleteInscriptionApi,
  adminDeleteMessageApi,
  adminDeleteProgramApi,
  adminFetchInscriptionsApi,
  adminFetchMessagesApi,
  adminFetchProgramsApi,
  adminLoginApi,
  adminReorderProgramsApi,
  adminResetProgramsApi,
  adminSaveProgramApi,
  adminUpdateInscriptionStatusApi,
  adminUpdateMessageStatusApi,
  adminVerifySessionApi,
  fetchPublicGallery,
} from '../lib/apiClient';
import {
  clearAdminApiToken,
  getAdminApiToken,
  isMysqlApiConfigured,
  setAdminApiToken,
} from '../lib/apiConfig';
import { appId, auth, db, isFirebaseConfigured } from '../lib/firebase';
import {
  compressImageToDataUrl,
  exportToCsv,
  LOCAL_STORAGE_KEYS,
  readLocalCatalogue,
  readLocalList,
  writeLocalList,
} from '../lib/storage';
import {
  ContactMessageRecord,
  DeleteConfirmation,
  GalleryCategory,
  GalleryPhoto,
  InscriptionRecord,
  InscriptionStatus,
  MessageStatus,
  ProgramItem,
} from '../types';
import { AdminProgramModal } from './AdminProgramModal';
import { ConfirmModal } from './ConfirmModal';

export type AdminTabType = 'inscriptions' | 'messages' | 'formations' | 'galerie';

interface AdminDashboardProps {
  onBackToSite: () => void;
  showToast: (message: string, type?: 'success' | 'error') => void;
  initialTab?: AdminTabType;
}

const formatWhatsAppHref = (rawPhone: string, text: string): string => {
  const digits = rawPhone.replace(/\D/g, '');
  const fullNumber = digits.length === 8 ? `216${digits}` : digits;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(text)}`;
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onBackToSite,
  showToast,
  initialTab = 'inscriptions',
}) => {
  const [adminUser, setAdminUser] = useState<FirebaseUser | null>(null);
  const [mysqlAuthenticated, setMysqlAuthenticated] = useState<boolean>(false);
  const [authReady, setAuthReady] = useState<boolean>(!isFirebaseConfigured && !isMysqlApiConfigured);
  const [demoUnlocked, setDemoUnlocked] = useState<boolean>(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  const [inscriptions, setInscriptions] = useState<InscriptionRecord[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [adminTab, setAdminTab] = useState<AdminTabType>(initialTab);
  const [statusFilter, setStatusFilter] = useState<string>('Tous');
  const [msgStatusFilter, setMsgStatusFilter] = useState<string>('Tous');
  const [adminSearch, setAdminSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<DeleteConfirmation | null>(null);

  // Formations & Dates state
  const [programModalOpen, setProgramModalOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState<ProgramItem | null>(null);
  const [inlineDates, setInlineDates] = useState<Record<string, string>>({});

  // Galerie Photo state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCategory, setPhotoCategory] = useState<GalleryCategory>('Séminaires');
  const [photoDateLabel, setPhotoDateLabel] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoSaving, setPhotoSaving] = useState(false);

  const isAuthenticated = isMysqlApiConfigured
    ? mysqlAuthenticated
    : isFirebaseConfigured
      ? Boolean(adminUser && !adminUser.isAnonymous)
      : demoUnlocked;

  useEffect(() => {
    setAdminTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (isMysqlApiConfigured) {
      const token = getAdminApiToken();
      if (!token) {
        setMysqlAuthenticated(false);
        setAuthReady(true);
        return;
      }
      adminVerifySessionApi()
        .then(() => {
          setMysqlAuthenticated(true);
        })
        .catch(() => {
          clearAdminApiToken();
          setMysqlAuthenticated(false);
        })
        .finally(() => {
          setAuthReady(true);
        });
      return;
    }

    if (!auth || !isFirebaseConfigured) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setAdminUser(currentUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;

    if (isMysqlApiConfigured) {
      let cancelled = false;
      setLoadingData(true);
      Promise.all([
        adminFetchInscriptionsApi(),
        adminFetchMessagesApi(),
        adminFetchProgramsApi(),
        fetchPublicGallery(),
      ])
        .then(([insc, msgs, progs, photos]) => {
          if (cancelled) return;
          setInscriptions(insc);
          setMessages(msgs);
          setPrograms(
            progs.length > 0 ? progs : CATALOGUE_DATA.map((p, idx) => ({ ...p, order: idx }))
          );
          setGalleryPhotos(photos.length > 0 ? photos : DEFAULT_GALLERY_PHOTOS);
        })
        .catch((err) => {
          console.error('Erreur chargement données MySQL:', err);
          if (!cancelled) {
            showToast('Impossible de charger les données depuis le serveur MySQL.', 'error');
          }
        })
        .finally(() => {
          if (!cancelled) setLoadingData(false);
        });
      return () => {
        cancelled = true;
      };
    }

    if (!db || !isFirebaseConfigured) {
      const localInsc = readLocalList<InscriptionRecord>(LOCAL_STORAGE_KEYS.inscriptions);
      localInsc.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setInscriptions(localInsc);

      const localMsgs = readLocalList<ContactMessageRecord>(LOCAL_STORAGE_KEYS.messages);
      localMsgs.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setMessages(localMsgs);

      const localProgs = readLocalCatalogue<ProgramItem>(LOCAL_STORAGE_KEYS.catalogue, CATALOGUE_DATA).map(
        (p, idx) => ({ ...p, order: typeof p.order === 'number' ? p.order : idx })
      );
      localProgs.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      setPrograms(localProgs);

      const localPhotos = readLocalCatalogue<GalleryPhoto>(
        LOCAL_STORAGE_KEYS.gallery,
        DEFAULT_GALLERY_PHOTOS
      );
      localPhotos.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setGalleryPhotos(localPhotos);

      setLoadingData(false);
      return;
    }

    setLoadingData(true);
    const inscRef = collection(db, 'artifacts', appId, 'public', 'data', 'inscriptions_devis');
    const msgRef = collection(db, 'artifacts', appId, 'public', 'data', 'messages');
    const progRef = collection(db, 'artifacts', appId, 'public', 'data', 'catalogue_programs');
    const galRef = collection(db, 'artifacts', appId, 'public', 'data', 'gallery_photos');

    const unsubInsc = onSnapshot(
      inscRef,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as InscriptionRecord[];
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setInscriptions(list);
        setLoadingData(false);
      },
      (error) => {
        console.error('Erreur lecture inscriptions/devis:', error);
        showToast('Droits insuffisants ou erreur de lecture Firestore.', 'error');
        setLoadingData(false);
      }
    );

    const unsubMsg = onSnapshot(msgRef, (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as ContactMessageRecord[];
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setMessages(list);
    });

    const unsubProg = onSnapshot(progRef, (snapshot) => {
      if (snapshot.empty) {
        setPrograms(CATALOGUE_DATA.map((p, idx) => ({ ...p, order: idx })));
        return;
      }
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as ProgramItem[];
      list.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
      setPrograms(list);
    });

    const unsubGal = onSnapshot(galRef, (snapshot) => {
      if (snapshot.empty) {
        setGalleryPhotos(DEFAULT_GALLERY_PHOTOS);
        return;
      }
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as GalleryPhoto[];
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setGalleryPhotos(list);
    });

    return () => {
      unsubInsc();
      unsubMsg();
      unsubProg();
      unsubGal();
    };
  }, [isAuthenticated, showToast]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      if (isMysqlApiConfigured) {
        const res = await adminLoginApi(loginEmail.trim(), loginPassword);
        setAdminApiToken(res.token);
        setMysqlAuthenticated(true);
        setLoginPassword('');
        showToast('Connexion administrateur MySQL réussie.');
        return;
      }

      if (!auth) return;
      await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPassword);
      setLoginPassword('');
      showToast('Connexion administrateur réussie.');
    } catch (err) {
      console.error('Erreur connexion admin:', err);
      setLoginError(
        err instanceof Error && isMysqlApiConfigured
          ? err.message
          : 'Email ou mot de passe incorrect, ou compte non autorisé.'
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    if (isMysqlApiConfigured) {
      clearAdminApiToken();
      setMysqlAuthenticated(false);
    } else if (auth && isFirebaseConfigured) {
      await signOut(auth);
    }
    setDemoUnlocked(false);
    setInscriptions([]);
    setMessages([]);
    showToast('Session administrateur fermée.');
  };

  // ==========================================================================
  // GESTION FORMATIONS & DATES
  // ==========================================================================
  const syncFirestoreCatalogueIfEmpty = async (listToSeed: ProgramItem[]) => {
    const firestore = db;
    if (!firestore || !isFirebaseConfigured) return;
    const batch = writeBatch(firestore);
    listToSeed.forEach((p, idx) => {
      const ref = doc(firestore, 'artifacts', appId, 'public', 'data', 'catalogue_programs', p.id);
      batch.set(ref, { ...p, order: typeof p.order === 'number' ? p.order : idx });
    });
    await batch.commit();
  };

  const handleSaveProgram = async (program: ProgramItem, isEdit: boolean) => {
    try {
      const nextOrder = isEdit ? (program.order ?? 0) : programs.length;
      const payload: ProgramItem = { ...program, order: nextOrder };

      if (isMysqlApiConfigured) {
        const saved = await adminSaveProgramApi(payload);
        const next = isEdit
          ? programs.map((p) => (p.id === saved.id ? saved : p))
          : [...programs, saved];
        setPrograms(next);
        notifySiteContentUpdated();
      } else if (db && isFirebaseConfigured) {
        if (programs.length === CATALOGUE_DATA.length && !localStorage.getItem('duo_firestore_seeded')) {
          await syncFirestoreCatalogueIfEmpty(programs);
          localStorage.setItem('duo_firestore_seeded', '1');
        }
        await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'catalogue_programs', payload.id), payload);
      } else {
        const next = isEdit
          ? programs.map((p) => (p.id === payload.id ? payload : p))
          : [...programs, payload];
        setPrograms(next);
        writeLocalList(LOCAL_STORAGE_KEYS.catalogue, next);
        notifySiteContentUpdated();
      }
      showToast(isEdit ? 'Formation mise à jour sur le site !' : 'Nouvelle formation ajoutée au catalogue !');
    } catch (err) {
      console.error('Erreur sauvegarde formation:', err);
      showToast('Impossible de sauvegarder la formation.', 'error');
    }
  };

  const handleQuickDateUpdate = async (program: ProgramItem) => {
    const newDate = (inlineDates[program.id] ?? program.nextDate).trim();
    if (!newDate) {
      showToast('Veuillez saisir une date valide.', 'error');
      return;
    }
    await handleSaveProgram({ ...program, nextDate: newDate }, true);
  };

  const handleMoveProgram = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= programs.length) return;

    const reordered = [...programs];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);
    const withOrders = reordered.map((p, idx) => ({ ...p, order: idx }));

    try {
      if (isMysqlApiConfigured) {
        await adminReorderProgramsApi(withOrders.map((p) => ({ id: p.id, order: p.order ?? 0 })));
        setPrograms(withOrders);
        notifySiteContentUpdated();
      } else {
        const firestore = db;
        if (firestore && isFirebaseConfigured) {
          const batch = writeBatch(firestore);
          withOrders.forEach((p) => {
            batch.set(doc(firestore, 'artifacts', appId, 'public', 'data', 'catalogue_programs', p.id), p);
          });
          await batch.commit();
        } else {
          setPrograms(withOrders);
          writeLocalList(LOCAL_STORAGE_KEYS.catalogue, withOrders);
          notifySiteContentUpdated();
        }
      }
      showToast('Ordre des formations mis à jour.');
    } catch (err) {
      console.error('Erreur réorganisation:', err);
      showToast("Erreur lors de la réorganisation.", 'error');
    }
  };

  const handleResetDefaultCatalogue = async () => {
    const defaults = CATALOGUE_DATA.map((p, idx) => ({ ...p, order: idx }));
    try {
      if (isMysqlApiConfigured) {
        const restored = await adminResetProgramsApi();
        setPrograms(restored);
        notifySiteContentUpdated();
      } else if (db && isFirebaseConfigured) {
        await syncFirestoreCatalogueIfEmpty(defaults);
      } else {
        setPrograms(defaults);
        writeLocalList(LOCAL_STORAGE_KEYS.catalogue, defaults);
        notifySiteContentUpdated();
      }
      setInlineDates({});
      showToast('Catalogue par défaut restauré.');
    } catch (err) {
      console.error('Erreur restauration catalogue:', err);
      showToast('Impossible de restaurer le catalogue.', 'error');
    }
  };

  // ==========================================================================
  // GESTION GALERIE PHOTOS
  // ==========================================================================
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Veuillez sélectionner un fichier image (JPG, PNG, WebP).', 'error');
      return;
    }
    try {
      const compressed = await compressImageToDataUrl(file);
      setPhotoUrl(compressed);
      if (!photoTitle.trim()) {
        setPhotoTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '));
      }
      showToast('Image chargée et optimisée ! Cliquez sur « Publier dans la Galerie ».');
    } catch (err) {
      console.error('Erreur lecture image:', err);
      showToast(err instanceof Error ? err.message : "Erreur lors du traitement de l'image.", 'error');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoUrl.trim()) {
      showToast('Importez une image depuis votre ordinateur ou collez une URL.', 'error');
      return;
    }
    setPhotoSaving(true);
    try {
      const newPhotoData = {
        title: photoTitle.trim(),
        category: photoCategory,
        dateLabel: photoDateLabel.trim(),
        caption: photoCaption.trim(),
        imageUrl: photoUrl.trim(),
        createdAt: Date.now(),
      };

      if (isMysqlApiConfigured) {
        const created = await adminAddGalleryPhotoApi(newPhotoData);
        setGalleryPhotos([created, ...galleryPhotos]);
        notifySiteContentUpdated();
      } else if (db && isFirebaseConfigured) {
        await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'gallery_photos'), newPhotoData);
      } else {
        const created: GalleryPhoto = { id: `photo-${Date.now()}`, ...newPhotoData };
        const next = [created, ...galleryPhotos];
        writeLocalList(LOCAL_STORAGE_KEYS.gallery, next);
        setGalleryPhotos(next);
        notifySiteContentUpdated();
      }

      setPhotoTitle('');
      setPhotoDateLabel('');
      setPhotoCaption('');
      setPhotoUrl('');
      showToast('Photo ajoutée à l’espace galerie du site !');
    } catch (err) {
      console.error('Erreur ajout photo:', err);
      showToast(err instanceof Error ? err.message : "Impossible d'enregistrer la photo.", 'error');
    } finally {
      setPhotoSaving(false);
    }
  };

  // ==========================================================================
  // FILTRES & ACTIONS INSCRIPTIONS / MESSAGES / SUPPRESSION
  // ==========================================================================
  const filteredInscriptions = useMemo(() => {
    const q = adminSearch.toLowerCase().trim();
    return inscriptions.filter((item) => {
      const matchStatus = statusFilter === 'Tous' || item.status === statusFilter;
      const matchSearch =
        !q ||
        (item.nom || '').toLowerCase().includes(q) ||
        (item.prenom || '').toLowerCase().includes(q) ||
        (item.entreprise || '').toLowerCase().includes(q) ||
        (item.fonction || '').toLowerCase().includes(q) ||
        (item.dossierNumber || '').toLowerCase().includes(q) ||
        (item.programme || '').toLowerCase().includes(q) ||
        (item.message || '').toLowerCase().includes(q) ||
        (item.telephone || '').includes(q);
      return matchStatus && matchSearch;
    });
  }, [inscriptions, statusFilter, adminSearch]);

  const filteredMessages = useMemo(() => {
    const q = adminSearch.toLowerCase().trim();
    return messages.filter((msg) => {
      const status = msg.status || 'Nouveau';
      const matchStatus = msgStatusFilter === 'Tous' || status === msgStatusFilter;
      const matchSearch =
        !q ||
        (msg.nom || '').toLowerCase().includes(q) ||
        (msg.sujet || '').toLowerCase().includes(q) ||
        (msg.message || '').toLowerCase().includes(q) ||
        (msg.email || '').toLowerCase().includes(q) ||
        (msg.telephone || '').includes(q);
      return matchStatus && matchSearch;
    });
  }, [messages, msgStatusFilter, adminSearch]);

  const handleInscriptionStatusChange = async (id: string, newStatus: InscriptionStatus) => {
    try {
      if (isMysqlApiConfigured) {
        await adminUpdateInscriptionStatusApi(id, newStatus);
        setInscriptions(inscriptions.map((item) => (item.id === id ? { ...item, status: newStatus } : item)));
      } else if (db && isFirebaseConfigured) {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'inscriptions_devis', id), {
          status: newStatus,
        });
      } else {
        const next = inscriptions.map((item) => (item.id === id ? { ...item, status: newStatus } : item));
        setInscriptions(next);
        writeLocalList(LOCAL_STORAGE_KEYS.inscriptions, next);
      }
      showToast(`Statut du dossier mis à jour : ${newStatus}`);
    } catch (err) {
      console.error('Erreur mise à jour statut:', err);
      showToast('Impossible de mettre à jour le statut.', 'error');
    }
  };

  const handleMessageStatusChange = async (id: string, newStatus: MessageStatus) => {
    try {
      if (isMysqlApiConfigured) {
        await adminUpdateMessageStatusApi(id, newStatus);
        setMessages(messages.map((item) => (item.id === id ? { ...item, status: newStatus } : item)));
      } else if (db && isFirebaseConfigured) {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'messages', id), {
          status: newStatus,
        });
      } else {
        const next = messages.map((item) => (item.id === id ? { ...item, status: newStatus } : item));
        setMessages(next);
        writeLocalList(LOCAL_STORAGE_KEYS.messages, next);
      }
      showToast(`Message marqué comme : ${newStatus}`);
    } catch (err) {
      console.error('Erreur mise à jour message:', err);
      showToast('Impossible de mettre à jour le message.', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirm) return;
    try {
      if (deleteConfirm.type === 'inscription') {
        if (isMysqlApiConfigured) {
          await adminDeleteInscriptionApi(deleteConfirm.id);
          setInscriptions(inscriptions.filter((item) => item.id !== deleteConfirm.id));
        } else if (db && isFirebaseConfigured) {
          await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'inscriptions_devis', deleteConfirm.id));
        } else {
          const next = inscriptions.filter((item) => item.id !== deleteConfirm.id);
          setInscriptions(next);
          writeLocalList(LOCAL_STORAGE_KEYS.inscriptions, next);
        }
      } else if (deleteConfirm.type === 'message') {
        if (isMysqlApiConfigured) {
          await adminDeleteMessageApi(deleteConfirm.id);
          setMessages(messages.filter((item) => item.id !== deleteConfirm.id));
        } else if (db && isFirebaseConfigured) {
          await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'messages', deleteConfirm.id));
        } else {
          const next = messages.filter((item) => item.id !== deleteConfirm.id);
          setMessages(next);
          writeLocalList(LOCAL_STORAGE_KEYS.messages, next);
        }
      } else if (deleteConfirm.type === 'program') {
        if (isMysqlApiConfigured) {
          await adminDeleteProgramApi(deleteConfirm.id);
          setPrograms(programs.filter((item) => item.id !== deleteConfirm.id));
          notifySiteContentUpdated();
        } else if (db && isFirebaseConfigured) {
          await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'catalogue_programs', deleteConfirm.id));
        } else {
          const next = programs.filter((item) => item.id !== deleteConfirm.id);
          setPrograms(next);
          writeLocalList(LOCAL_STORAGE_KEYS.catalogue, next);
          notifySiteContentUpdated();
        }
      } else if (deleteConfirm.type === 'photo') {
        if (isMysqlApiConfigured) {
          await adminDeleteGalleryPhotoApi(deleteConfirm.id);
          setGalleryPhotos(galleryPhotos.filter((item) => item.id !== deleteConfirm.id));
          notifySiteContentUpdated();
        } else if (db && isFirebaseConfigured) {
          await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'gallery_photos', deleteConfirm.id));
        } else {
          const next = galleryPhotos.filter((item) => item.id !== deleteConfirm.id);
          setGalleryPhotos(next);
          writeLocalList(LOCAL_STORAGE_KEYS.gallery, next);
          notifySiteContentUpdated();
        }
      }
      showToast('Élément supprimé avec succès.');
    } catch (err) {
      console.error('Erreur suppression:', err);
      showToast('Erreur lors de la suppression.', 'error');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const handleExportCsv = () => {
    const dateSlug = new Date().toISOString().slice(0, 10);
    if (adminTab === 'inscriptions') {
      exportToCsv(
        `duo-formation-inscriptions-${dateSlug}.csv`,
        [
          'Dossier',
          'Date',
          'Profil',
          'Entreprise',
          'Fonction',
          'Prénom',
          'Nom',
          'Téléphone',
          'Email',
          'Programme',
          'Format',
          'Participants',
          'Précisions',
          'Statut',
        ],
        filteredInscriptions.map((i) => [
          i.dossierNumber,
          i.createdDateStr,
          i.profil,
          i.entreprise,
          i.fonction,
          i.prenom,
          i.nom,
          i.telephone,
          i.email,
          i.programme,
          i.formatSouhaite,
          i.profil === 'Entreprise' ? i.nbParticipants : '1',
          i.message,
          i.status,
        ])
      );
      showToast('Export CSV des inscriptions téléchargé.');
    } else if (adminTab === 'messages') {
      exportToCsv(
        `duo-formation-messages-${dateSlug}.csv`,
        ['Date', 'Nom / Entreprise', 'Téléphone', 'Email', 'Sujet', 'Message', 'Statut'],
        filteredMessages.map((m) => [
          m.createdDateStr,
          m.nom,
          m.telephone,
          m.email,
          m.sujet,
          m.message,
          m.status || 'Nouveau',
        ])
      );
      showToast('Export CSV des messages téléchargé.');
    }
  };

  if (!authReady) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <RefreshCw className="w-7 h-7 animate-spin text-[#65B32E]" />
          <span className="text-sm font-medium">Vérification de la session administrateur...</span>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="max-w-md mx-auto px-4 py-16 min-h-[75vh]">
        <button
          type="button"
          onClick={onBackToSite}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#073317] hover:text-[#65B32E] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au site public</span>
        </button>

        <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#073317] text-[#8ED448] flex items-center justify-center mx-auto shadow-md">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#073317]">Espace Administration</h1>
            <p className="text-xs sm:text-sm text-gray-600">
              {isMysqlApiConfigured
                ? 'Connectez-vous avec votre compte administrateur MySQL pour gérer les dossiers, formations et photos.'
                : isFirebaseConfigured
                  ? 'Connectez-vous avec votre compte administrateur Firebase pour gérer les dossiers, formations et photos.'
                  : 'Mode Démonstration Local : aucune base distante détectée (.env).'}
            </p>
          </div>

          {isMysqlApiConfigured || isFirebaseConfigured ? (
            <form onSubmit={handleLogin} className="space-y-4">
              {loginError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {loginError}
                </div>
              )}
              <div>
                <label htmlFor="admin-email" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                  Email Administrateur
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@duoformationtechnologie.com.tn"
                  className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                />
              </div>
              <div>
                <label htmlFor="admin-password" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                  Mot de passe
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                />
              </div>
              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3.5 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                {loginLoading ? 'Connexion...' : 'Se connecter'}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Stockage local du navigateur actif</span>
                </div>
                <p>
                  Les données (inscriptions, dates de formations, galerie photos) sont sauvegardées dans ce navigateur.
                  Configurez <code className="font-mono">.env</code> pour activer Firebase en production.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDemoUnlocked(true)}
                className="w-full py-3.5 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Ouvrir l'espace démo local
              </button>
            </div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[75vh]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#073317] hover:text-[#65B32E] mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour au site public</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#073317] flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-[#65B32E]" />
            <span>Espace Administration — Duo Formation</span>
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Pilotez les inscriptions, messages, l'organisation des formations/dates et la galerie photo du site.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {(adminTab === 'inscriptions' || adminTab === 'messages') && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-emerald-200 text-[#073317] hover:bg-emerald-50 font-bold text-xs sm:text-sm shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#65B32E]" />
              <span>Exporter CSV</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 font-bold text-xs sm:text-sm cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>

      {!isMysqlApiConfigured && !isFirebaseConfigured && (
        <div className="mb-6 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Mode Démonstration Local :</strong> vos modifications sur les dates, formations et photos s'appliquent
            immédiatement sur ce navigateur.
          </span>
        </div>
      )}

      {/* Statistiques Admin */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-gray-500">Inscriptions &amp; Devis</div>
          <div className="text-3xl font-extrabold text-[#073317] mt-1">{inscriptions.length}</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-[#65B32E]">Messages reçus</div>
          <div className="text-3xl font-extrabold text-[#65B32E] mt-1">{messages.length}</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-amber-600">Formations &amp; Séminaires</div>
          <div className="text-3xl font-extrabold text-amber-600 mt-1">{programs.length}</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-blue-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-blue-600">Photos Galerie</div>
          <div className="text-3xl font-extrabold text-blue-600 mt-1">{galleryPhotos.length}</div>
        </div>
      </div>

      {/* Onglets Admin */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap bg-white p-1.5 rounded-2xl border border-emerald-100 shadow-sm gap-1">
          {[
            { id: 'inscriptions' as const, label: `Inscriptions (${inscriptions.length})`, icon: FileText },
            { id: 'messages' as const, label: `Messages (${messages.length})`, icon: MessageSquare },
            { id: 'formations' as const, label: `Formations & Dates (${programs.length})`, icon: Calendar },
            { id: 'galerie' as const, label: `Espace Galerie (${galleryPhotos.length})`, icon: Camera },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAdminTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  adminTab === tab.id ? 'bg-[#073317] text-white shadow' : 'text-gray-600 hover:text-[#073317]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {(adminTab === 'inscriptions' || adminTab === 'messages') && (
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                placeholder="Rechercher nom, dossier..."
                className="pl-10 pr-4 py-2 rounded-xl border border-emerald-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>

            {adminTab === 'inscriptions' ? (
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filtrer les inscriptions par statut"
                className="px-4 py-2 rounded-xl border border-emerald-200 bg-white text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              >
                <option value="Tous">Tous les statuts</option>
                <option value="En attente">En attente</option>
                <option value="Devis envoyé">Devis envoyé</option>
                <option value="Confirmé">Confirmé</option>
                <option value="Annulé">Annulé</option>
              </select>
            ) : (
              <select
                value={msgStatusFilter}
                onChange={(e) => setMsgStatusFilter(e.target.value)}
                aria-label="Filtrer les messages par statut"
                className="px-4 py-2 rounded-xl border border-emerald-200 bg-white text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              >
                <option value="Tous">Tous les statuts</option>
                <option value="Nouveau">Nouveau</option>
                <option value="Traité">Traité</option>
              </select>
            )}
          </div>
        )}
      </div>

      {/* ONGLET 1 : INSCRIPTIONS */}
      {adminTab === 'inscriptions' && (
        <div className="bg-white rounded-3xl border border-emerald-100 shadow-sm overflow-hidden">
          {loadingData ? (
            <div className="p-12 text-center text-gray-500 flex flex-col items-center gap-2">
              <RefreshCw className="w-6 h-6 animate-spin text-[#65B32E]" />
              <span>Chargement des dossiers...</span>
            </div>
          ) : filteredInscriptions.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              Aucune inscription ou demande de devis correspondante.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-emerald-50/70 border-b border-emerald-100 text-xs font-bold uppercase text-[#073317]">
                    <th className="py-4 px-5">Dossier &amp; Date</th>
                    <th className="py-4 px-5">Profil &amp; Contact</th>
                    <th className="py-4 px-5">Programme &amp; Précisions</th>
                    <th className="py-4 px-5">Format &amp; Effectif</th>
                    <th className="py-4 px-5">Statut</th>
                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {filteredInscriptions.map((item) => (
                    <tr key={item.id} className="hover:bg-emerald-50/30 transition-colors align-top">
                      <td className="py-4 px-5 whitespace-nowrap">
                        <div className="font-mono font-bold text-[#073317]">{item.dossierNumber}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{item.createdDateStr}</div>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              item.profil === 'Entreprise'
                                ? 'bg-[#073317] text-white'
                                : 'bg-emerald-100 text-[#073317]'
                            }`}
                          >
                            {item.profil || 'Particulier'}
                          </span>
                          {item.entreprise && (
                            <span className="font-bold text-[#073317] text-xs">{item.entreprise}</span>
                          )}
                        </div>
                        <div className="font-bold text-gray-900">
                          {item.prenom} {item.nom}
                          {item.fonction && (
                            <span className="ml-1.5 text-xs font-medium text-gray-500">({item.fonction})</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-600 mt-0.5">
                          {item.telephone} • {item.email}
                        </div>
                      </td>
                      <td className="py-4 px-5 max-w-xs">
                        <div className="font-semibold text-[#073317] leading-snug">{item.programme}</div>
                        {item.message && (
                          <p className="mt-1.5 text-xs text-gray-600 bg-emerald-50/70 p-2 rounded-lg leading-relaxed">
                            {item.message}
                          </p>
                        )}
                      </td>
                      <td className="py-4 px-5 text-xs text-gray-700">
                        <div className="font-semibold">{item.formatSouhaite}</div>
                        {item.profil === 'Entreprise' && item.nbParticipants && (
                          <div className="text-gray-500 mt-0.5">{item.nbParticipants} participant(s)</div>
                        )}
                      </td>
                      <td className="py-4 px-5">
                        <select
                          value={item.status || 'En attente'}
                          onChange={(e) => handleInscriptionStatusChange(item.id, e.target.value as InscriptionStatus)}
                          aria-label={`Statut du dossier ${item.dossierNumber}`}
                          className={`text-xs font-bold px-3 py-1.5 rounded-full border cursor-pointer focus:outline-none ${
                            item.status === 'Confirmé'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                              : item.status === 'Devis envoyé'
                                ? 'bg-blue-100 text-blue-800 border-blue-200'
                                : item.status === 'Annulé'
                                  ? 'bg-red-100 text-red-800 border-red-200'
                                  : 'bg-amber-100 text-amber-800 border-amber-200'
                          }`}
                        >
                          <option value="En attente">En attente</option>
                          <option value="Devis envoyé">Devis envoyé</option>
                          <option value="Confirmé">Confirmé</option>
                          <option value="Annulé">Annulé</option>
                        </select>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="inline-flex items-center gap-1">
                          {item.telephone && (
                            <a
                              href={formatWhatsAppHref(
                                item.telephone,
                                `Bonjour ${item.prenom} ${item.nom}, suite à votre dossier ${item.dossierNumber} chez DUO Formation concernant "${item.programme}"...`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Répondre sur WhatsApp"
                              aria-label={`Contacter ${item.prenom} ${item.nom} sur WhatsApp`}
                              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
                            >
                              <Phone className="w-4 h-4" />
                            </a>
                          )}
                          {item.email && (
                            <a
                              href={`mailto:${item.email}?subject=${encodeURIComponent(
                                `DUO Formation - Dossier ${item.dossierNumber}`
                              )}`}
                              title="Envoyer un email"
                              aria-label={`Envoyer un email à ${item.prenom} ${item.nom}`}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                            >
                              <Mail className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteConfirm({
                                type: 'inscription',
                                id: item.id,
                                label: `${item.prenom} ${item.nom} (${item.dossierNumber})`,
                              })
                            }
                            className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                            title="Supprimer ce dossier"
                            aria-label={`Supprimer le dossier ${item.dossierNumber}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ONGLET 2 : MESSAGES */}
      {adminTab === 'messages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredMessages.length === 0 ? (
            <div className="col-span-full bg-white p-12 rounded-3xl border border-emerald-100 text-center text-gray-500">
              Aucun message d'assistance correspondant.
            </div>
          ) : (
            filteredMessages.map((msg) => (
              <div
                key={msg.id}
                className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-[#073317] text-base">{msg.sujet || "Demande d'assistance"}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">{msg.createdDateStr}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={msg.status || 'Nouveau'}
                        onChange={(e) => handleMessageStatusChange(msg.id, e.target.value as MessageStatus)}
                        aria-label={`Statut du message de ${msg.nom}`}
                        className={`text-xs font-bold px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none ${
                          msg.status === 'Traité'
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                            : 'bg-amber-100 text-amber-800 border-amber-200'
                        }`}
                      >
                        <option value="Nouveau">Nouveau</option>
                        <option value="Traité">Traité</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteConfirm({
                            type: 'message',
                            id: msg.id,
                            label: `Message de ${msg.nom}`,
                          })
                        }
                        aria-label={`Supprimer le message de ${msg.nom}`}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mt-3 bg-emerald-50/50 p-3.5 rounded-xl leading-relaxed">
                    {msg.message}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100 text-xs text-gray-600">
                  <div>
                    <span className="font-bold text-gray-800 block">{msg.nom}</span>
                    <span>
                      {msg.telephone} • {msg.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {msg.telephone && (
                      <a
                        href={formatWhatsAppHref(
                          msg.telephone,
                          `Bonjour ${msg.nom}, suite à votre message "${msg.sujet}" chez DUO Formation...`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-[#073317] hover:bg-emerald-100 font-semibold"
                      >
                        WhatsApp
                      </a>
                    )}
                    {msg.email && (
                      <a
                        href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.sujet}`)}`}
                        className="px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold"
                      >
                        Email
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ONGLET 3 : FORMATIONS & DATES */}
      {adminTab === 'formations' && (
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#073317]">
                Organisation des Formations, Séminaires &amp; Dates
              </h2>
              <p className="text-xs sm:text-sm text-gray-600">
                Modifiez directement les dates de session, réorganisez l'ordre (↑/↓) ou ajoutez de nouveaux programmes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleResetDefaultCatalogue}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurer par défaut</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingProgram(null);
                  setProgramModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-xs sm:text-sm font-bold shadow cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4 text-[#8ED448]" />
                <span>Ajouter une formation</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {programs.map((prog, index) => {
              const currentDateVal = inlineDates[prog.id] ?? prog.nextDate;
              const dateDirty = currentDateVal !== prog.nextDate;

              return (
                <div
                  key={prog.id}
                  className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#65B32E] bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        #{index + 1}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#073317] text-white">
                        {prog.category}
                      </span>
                      <span className="text-xs font-semibold text-gray-500">
                        {prog.duration} • {prog.badge}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-[#073317] text-base leading-snug">{prog.title}</h3>
                    <p className="text-xs text-gray-500 truncate">{prog.format}</p>
                  </div>

                  {/* Modification rapide de date */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-[#F7FAF7] border border-emerald-200 rounded-xl px-3 py-1.5">
                      <Calendar className="w-4 h-4 text-[#65B32E] shrink-0" />
                      <input
                        type="text"
                        aria-label={`Date de session pour ${prog.title}`}
                        value={currentDateVal}
                        onChange={(e) =>
                          setInlineDates((prev) => ({ ...prev, [prog.id]: e.target.value }))
                        }
                        className="bg-transparent text-xs sm:text-sm font-semibold text-[#073317] focus:outline-none w-52 sm:w-56"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleQuickDateUpdate(prog)}
                      title="Enregistrer la date"
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        dateDirty
                          ? 'bg-[#65B32E] text-white shadow'
                          : 'bg-emerald-50 text-[#073317] hover:bg-emerald-100'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Valider date</span>
                    </button>
                  </div>

                  {/* Actions ordre / édition / suppression */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleMoveProgram(index, -1)}
                      aria-label={`Monter ${prog.title}`}
                      title="Monter"
                      className="p-2 rounded-xl bg-gray-100 hover:bg-emerald-50 text-gray-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={index === programs.length - 1}
                      onClick={() => handleMoveProgram(index, 1)}
                      aria-label={`Descendre ${prog.title}`}
                      title="Descendre"
                      className="p-2 rounded-xl bg-gray-100 hover:bg-emerald-50 text-gray-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProgram(prog);
                        setProgramModalOpen(true);
                      }}
                      aria-label={`Modifier ${prog.title}`}
                      title="Modifier tout le programme"
                      className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDeleteConfirm({
                          type: 'program',
                          id: prog.id,
                          label: prog.title,
                        })
                      }
                      aria-label={`Supprimer ${prog.title}`}
                      title="Supprimer"
                      className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ONGLET 4 : ESPACE GALERIE (AJOUTER DES PHOTOS) */}
      {adminTab === 'galerie' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Formulaire Ajout Photo */}
          <form
            onSubmit={handleAddPhoto}
            className="lg:col-span-5 bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#073317] text-[#8ED448] flex items-center justify-center">
                <ImagePlus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#073317]">Ajouter une Photo au Site</h2>
                <p className="text-xs text-gray-500">Publiée instantanément dans l'Espace Galerie.</p>
              </div>
            </div>

            {/* Bouton Importer fichier */}
            <div className="p-4 rounded-2xl bg-[#F7FAF7] border-2 border-dashed border-emerald-200 text-center space-y-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="gallery-file-upload"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#65B32E] hover:bg-[#073317] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Importer une photo depuis votre PC</span>
              </button>
              <p className="text-[11px] text-gray-500">
                Formats JPG, PNG, WebP (optimisation automatique)
              </p>
            </div>

            <div>
              <label htmlFor="photo-url" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Ou lien URL d'image
              </label>
              <input
                id="photo-url"
                type="text"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://... (ou généré automatiquement à l'import)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>

            {photoUrl && (
              <div className="rounded-2xl overflow-hidden border border-emerald-100 bg-black/5 aspect-[16/10]">
                <img src={photoUrl} alt="Aperçu avant publication" className="w-full h-full object-cover" />
              </div>
            )}

            <div>
              <label htmlFor="photo-title" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Titre de la photo *
              </label>
              <input
                id="photo-title"
                required
                type="text"
                value={photoTitle}
                onChange={(e) => setPhotoTitle(e.target.value)}
                placeholder="Ex: Séminaire Froid Industriel — Tunis"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="photo-cat" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                  Catégorie
                </label>
                <select
                  id="photo-cat"
                  value={photoCategory}
                  onChange={(e) => setPhotoCategory(e.target.value as GalleryCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm font-semibold text-[#073317] focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                >
                  <option value="Séminaires">Séminaires</option>
                  <option value="Formations">Formations</option>
                  <option value="Ateliers">Ateliers</option>
                  <option value="Événements">Événements</option>
                </select>
              </div>
              <div>
                <label htmlFor="photo-date" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                  Date / Lieu
                </label>
                <input
                  id="photo-date"
                  type="text"
                  value={photoDateLabel}
                  onChange={(e) => setPhotoDateLabel(e.target.value)}
                  placeholder="Ex: Janvier 2027 • Tunis"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="photo-caption" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Légende (optionnel)
              </label>
              <textarea
                id="photo-caption"
                rows={2}
                value={photoCaption}
                onChange={(e) => setPhotoCaption(e.target.value)}
                placeholder="Description courte de la photo..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>

            <button
              type="submit"
              disabled={photoSaving}
              className="w-full py-3.5 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white font-bold text-sm shadow transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <ImagePlus className="w-4 h-4 text-[#8ED448]" />
              <span>{photoSaving ? 'Publication...' : 'Publier dans la Galerie'}</span>
            </button>
          </form>

          {/* Grille des photos existantes */}
          <div className="lg:col-span-7">
            {galleryPhotos.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-emerald-100 text-center text-gray-500 space-y-2">
                <Camera className="w-10 h-10 text-emerald-200 mx-auto" />
                <p className="font-semibold text-[#073317]">Aucune photo publiée pour le moment</p>
                <p className="text-xs">
                  Utilisez le bouton « Importer une photo depuis votre PC » à gauche pour enrichir votre Espace Galerie.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {galleryPhotos.map((photo) => (
                  <div
                    key={photo.id}
                    className="bg-white rounded-2xl overflow-hidden border border-emerald-100 shadow-sm flex flex-col justify-between"
                  >
                    <div className="aspect-[16/10] bg-emerald-950/5 overflow-hidden">
                      <img src={photo.imageUrl} alt={photo.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase text-[#65B32E]">
                          {photo.category} {photo.dateLabel ? `• ${photo.dateLabel}` : ''}
                        </span>
                        <h3 className="font-bold text-sm text-[#073317] truncate">{photo.title}</h3>
                        {photo.caption && <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">{photo.caption}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteConfirm({
                            type: 'photo',
                            id: photo.id,
                            label: photo.title,
                          })
                        }
                        aria-label={`Supprimer la photo ${photo.title}`}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-xl shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <AdminProgramModal
        open={programModalOpen}
        initialProgram={editingProgram}
        onClose={() => setProgramModalOpen(false)}
        onSave={handleSaveProgram}
      />

      <ConfirmModal
        confirmation={deleteConfirm}
        onCancel={() => setDeleteConfirm(null)}
        onConfirm={handleConfirmDelete}
      />
    </main>
  );
};

export default AdminDashboard;
