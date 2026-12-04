import React, { useEffect, useMemo, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, onSnapshot, updateDoc } from 'firebase/firestore';
import {
  AlertTriangle,
  ArrowLeft,
  Download,
  FileText,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { appId, auth, db, isFirebaseConfigured } from '../lib/firebase';
import { exportToCsv, LOCAL_STORAGE_KEYS, readLocalList, writeLocalList } from '../lib/storage';
import {
  ContactMessageRecord,
  DeleteConfirmation,
  InscriptionRecord,
  InscriptionStatus,
  MessageStatus,
} from '../types';
import { ConfirmModal } from './ConfirmModal';

interface AdminDashboardProps {
  onBackToSite: () => void;
  showToast: (message: string, type?: 'success' | 'error') => void;
}

const formatWhatsAppHref = (rawPhone: string, text: string): string => {
  const digits = rawPhone.replace(/\D/g, '');
  const fullNumber = digits.length === 8 ? `216${digits}` : digits;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(text)}`;
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToSite, showToast }) => {
  const [adminUser, setAdminUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(!isFirebaseConfigured);
  const [demoUnlocked, setDemoUnlocked] = useState<boolean>(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  const [inscriptions, setInscriptions] = useState<InscriptionRecord[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [adminTab, setAdminTab] = useState<'inscriptions' | 'messages'>('inscriptions');
  const [statusFilter, setStatusFilter] = useState<string>('Tous');
  const [msgStatusFilter, setMsgStatusFilter] = useState<string>('Tous');
  const [adminSearch, setAdminSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<DeleteConfirmation | null>(null);

  const isAuthenticated = isFirebaseConfigured ? Boolean(adminUser && !adminUser.isAnonymous) : demoUnlocked;

  useEffect(() => {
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

    if (!db || !isFirebaseConfigured) {
      const localInsc = readLocalList<InscriptionRecord>(LOCAL_STORAGE_KEYS.inscriptions);
      localInsc.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setInscriptions(localInsc);

      const localMsgs = readLocalList<ContactMessageRecord>(LOCAL_STORAGE_KEYS.messages);
      localMsgs.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setMessages(localMsgs);
      setLoadingData(false);
      return;
    }

    setLoadingData(true);
    const inscRef = collection(db, 'artifacts', appId, 'public', 'data', 'inscriptions_devis');
    const msgRef = collection(db, 'artifacts', appId, 'public', 'data', 'messages');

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
        showToast("Droits insuffisants ou erreur de lecture Firestore.", 'error');
        setLoadingData(false);
      }
    );

    const unsubMsg = onSnapshot(
      msgRef,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as ContactMessageRecord[];
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setMessages(list);
      },
      (error) => {
        console.error('Erreur lecture messages:', error);
      }
    );

    return () => {
      unsubInsc();
      unsubMsg();
    };
  }, [isAuthenticated, showToast]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setLoginError(null);
    setLoginLoading(true);
    try {
      await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPassword);
      setLoginPassword('');
      showToast('Connexion administrateur réussie.');
    } catch (err) {
      console.error('Erreur connexion admin:', err);
      setLoginError('Email ou mot de passe incorrect, ou compte non autorisé.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    if (auth && isFirebaseConfigured) {
      await signOut(auth);
    }
    setDemoUnlocked(false);
    setInscriptions([]);
    setMessages([]);
    showToast('Session administrateur fermée.');
  };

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
      if (db && isFirebaseConfigured) {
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
      if (db && isFirebaseConfigured) {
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
      const colName = deleteConfirm.type === 'inscription' ? 'inscriptions_devis' : 'messages';
      if (db && isFirebaseConfigured) {
        await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', colName, deleteConfirm.id));
      } else if (deleteConfirm.type === 'inscription') {
        const next = inscriptions.filter((item) => item.id !== deleteConfirm.id);
        setInscriptions(next);
        writeLocalList(LOCAL_STORAGE_KEYS.inscriptions, next);
      } else {
        const next = messages.filter((item) => item.id !== deleteConfirm.id);
        setMessages(next);
        writeLocalList(LOCAL_STORAGE_KEYS.messages, next);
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
    } else {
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
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4619] hover:text-[#65B32E] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au site public</span>
        </button>

        <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#0B4619] text-[#8ED448] flex items-center justify-center mx-auto shadow-md">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#0B4619]">Espace Administration</h1>
            <p className="text-xs sm:text-sm text-gray-600">
              {isFirebaseConfigured
                ? 'Connectez-vous avec votre compte administrateur Firebase pour gérer les dossiers et messages.'
                : 'Mode Démonstration Local : aucune configuration Firebase détectée (.env).'}
            </p>
          </div>

          {isFirebaseConfigured ? (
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
                  className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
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
                  className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                />
              </div>
              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3.5 rounded-xl bg-[#0B4619] hover:bg-[#65B32E] text-white font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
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
                  Les données affichées proviennent uniquement de ce navigateur. Pour activer l'authentification réelle et
                  la base Firestore partagée, renseignez vos clés dans <code className="font-mono">.env</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDemoUnlocked(true)}
                className="w-full py-3.5 rounded-xl bg-[#0B4619] hover:bg-[#65B32E] text-white font-bold text-sm transition-colors cursor-pointer"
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
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4619] hover:text-[#65B32E] mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour au site public</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B4619] flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-[#65B32E]" />
            <span>Espace Administration — Duo Formation</span>
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Gestion des inscriptions aux séminaires, demandes de devis entreprises et messages d'assistance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-emerald-200 text-[#0B4619] hover:bg-emerald-50 font-bold text-xs sm:text-sm shadow-sm cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#65B32E]" />
            <span>Exporter CSV</span>
          </button>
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

      {!isFirebaseConfigured && (
        <div className="mb-6 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Mode Démonstration Local :</strong> sans fichier <code className="font-mono">.env</code> Firebase,
            seules les demandes soumises depuis ce navigateur apparaissent ici.
          </span>
        </div>
      )}

      {/* Statistiques Admin */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-gray-500">Total Inscriptions &amp; Devis</div>
          <div className="text-3xl font-extrabold text-[#0B4619] mt-1">{inscriptions.length}</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-[#65B32E]">Demandes Entreprises</div>
          <div className="text-3xl font-extrabold text-[#65B32E] mt-1">
            {inscriptions.filter((i) => i.profil === 'Entreprise').length}
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-amber-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-amber-600">En Attente</div>
          <div className="text-3xl font-extrabold text-amber-600 mt-1">
            {inscriptions.filter((i) => i.status === 'En attente').length}
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-blue-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-blue-600">Messages &amp; Assistance</div>
          <div className="text-3xl font-extrabold text-blue-600 mt-1">{messages.length}</div>
        </div>
      </div>

      {/* Onglets & Filtres */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="inline-flex bg-white p-1.5 rounded-2xl border border-emerald-100 shadow-sm">
          <button
            type="button"
            onClick={() => setAdminTab('inscriptions')}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              adminTab === 'inscriptions' ? 'bg-[#0B4619] text-white shadow' : 'text-gray-600 hover:text-[#0B4619]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Inscriptions &amp; Devis ({inscriptions.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setAdminTab('messages')}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              adminTab === 'messages' ? 'bg-[#0B4619] text-white shadow' : 'text-gray-600 hover:text-[#0B4619]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Messages &amp; Assistance ({messages.length})</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={adminSearch}
              onChange={(e) => setAdminSearch(e.target.value)}
              placeholder="Rechercher nom, entreprise, dossier..."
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
      </div>

      {/* Tableau Inscriptions & Devis */}
      {adminTab === 'inscriptions' ? (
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
                  <tr className="bg-emerald-50/70 border-b border-emerald-100 text-xs font-bold uppercase text-[#0B4619]">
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
                        <div className="font-mono font-bold text-[#0B4619]">{item.dossierNumber}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{item.createdDateStr}</div>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              item.profil === 'Entreprise'
                                ? 'bg-[#0B4619] text-white'
                                : 'bg-emerald-100 text-[#0B4619]'
                            }`}
                          >
                            {item.profil || 'Particulier'}
                          </span>
                          {item.entreprise && (
                            <span className="font-bold text-[#0B4619] text-xs">{item.entreprise}</span>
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
                        <div className="font-semibold text-[#0B4619] leading-snug">{item.programme}</div>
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
      ) : (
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
                      <h3 className="font-bold text-[#0B4619] text-base">
                        {msg.sujet || "Demande d'assistance"}
                      </h3>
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
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-[#0B4619] hover:bg-emerald-100 font-semibold"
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

      <ConfirmModal
        confirmation={deleteConfirm}
        onCancel={() => setDeleteConfirm(null)}
        onConfirm={handleConfirmDelete}
      />
    </main>
  );
};

export default AdminDashboard;
