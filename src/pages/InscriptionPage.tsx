import React, { useEffect, useState } from 'react';
import { AlertTriangle, Building2, Check, CheckCircle2, RefreshCw, User } from 'lucide-react';
import { WhatsAppIcon } from '../components/DuoLogo';
import { PageHeader } from '../components/PageHeader';
import { CATALOGUE_DATA, SITE_CONTACT } from '../data/catalogue';
import { isMysqlApiConfigured } from '../lib/apiConfig';
import { isFirebaseConfigured } from '../lib/firebaseConfig';
import { useRouter } from '../router/Router';
import { submitInscriptionRequest } from '../services/submissions';
import { InscriptionFormData, ProfilType, ProgramItem, SuccessDossier } from '../types';

export interface InscriptionPrefillState {
  programme?: string;
  formatSouhaite?: string;
  profil?: ProfilType;
}

interface InscriptionPageProps {
  programs: ProgramItem[];
  showToast: (message: string, type?: 'success' | 'error') => void;
}

const createInitialForm = (programs: ProgramItem[]): InscriptionFormData => ({
  profil: 'Entreprise',
  nom: '',
  prenom: '',
  entreprise: '',
  fonction: '',
  nbParticipants: '5',
  telephone: '',
  email: '',
  programme: programs[0]?.title ?? CATALOGUE_DATA[0].title,
  formatSouhaite: 'Séminaire / Inter-entreprise',
  message: '',
});

export const InscriptionPage: React.FC<InscriptionPageProps> = ({ programs, showToast }) => {
  const { state, search } = useRouter();
  const [regForm, setRegForm] = useState<InscriptionFormData>(() => createInitialForm(programs));
  const [regSubmitting, setRegSubmitting] = useState(false);
  const [regSuccessDossier, setRegSuccessDossier] = useState<SuccessDossier | null>(null);

  useEffect(() => {
    const navState = (state ?? {}) as InscriptionPrefillState;
    const params = new URLSearchParams(search);
    const progParam = navState.programme ?? params.get('programme') ?? undefined;
    const formatParam = navState.formatSouhaite ?? params.get('format') ?? undefined;
    const profilParam =
      navState.profil ??
      (params.get('profil') === 'Particulier' || params.get('profil') === 'Entreprise'
        ? (params.get('profil') as ProfilType)
        : undefined);

    if (progParam || formatParam || profilParam) {
      setRegSuccessDossier(null);
      setRegForm((prev) => ({
        ...prev,
        programme: progParam ?? prev.programme,
        formatSouhaite: formatParam ?? prev.formatSouhaite,
        profil: profilParam ?? prev.profil,
      }));
    }
  }, [state, search]);

  const handleInscriptionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegSubmitting(true);
    try {
      const { dossierNumber } = await submitInscriptionRequest(regForm);

      setRegSuccessDossier({
        dossierNumber,
        nomComplet:
          regForm.profil === 'Entreprise' && regForm.entreprise
            ? `${regForm.prenom} ${regForm.nom} (${regForm.entreprise})`
            : `${regForm.prenom} ${regForm.nom}`,
        programme: regForm.programme,
        profil: regForm.profil,
        telephone: regForm.telephone,
      });

      setRegForm({
        ...createInitialForm(programs),
        profil: regForm.profil,
      });

      showToast(`Demande enregistrée ! Dossier ${dossierNumber}`);
    } catch (err) {
      console.error('Erreur soumission inscription/devis:', err);
      showToast("Une erreur est survenue lors de l'envoi.", 'error');
    } finally {
      setRegSubmitting(false);
    }
  };

  return (
    <div className="page-enter">
      <PageHeader
        badge="Inscriptions & Devis Sur-Mesure"
        title="Demander un devis ou inscrire un collaborateur"
        description="Particulier ou Entreprise, recevez votre numéro de dossier immédiatement et une proposition détaillée sous 24h."
        breadcrumbs={[{ label: 'Devis & Inscription' }]}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F7FAF7] rounded-3xl p-6 sm:p-10 shadow-xl border border-emerald-950/10">
            {!isMysqlApiConfigured && !isFirebaseConfigured && !regSuccessDossier && (
              <div className="mb-6 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Mode Démonstration Local :</strong> les demandes sont enregistrées dans votre navigateur pour
                  test. Pour une confirmation immédiate avec notre équipe, utilisez aussi le bouton WhatsApp après
                  validation.
                </span>
              </div>
            )}

            {regSuccessDossier ? (
              <div className="text-center py-8 space-y-5 bg-white rounded-2xl p-6 border border-emerald-100">
                <div className="w-20 h-20 rounded-full bg-emerald-100 text-[#073317] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-11 h-11 text-[#65B32E]" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#073317]">Demande Enregistrée avec Succès !</h2>
                <p className="text-gray-600 max-w-md mx-auto text-sm sm:text-base">
                  Merci <strong>{regSuccessDossier.nomComplet}</strong>. Votre demande ({regSuccessDossier.profil}) pour{' '}
                  <strong className="text-[#073317]">{regSuccessDossier.programme}</strong> a bien été enregistrée.
                </p>
                <div className="inline-block bg-[#F7FAF7] border-2 border-dashed border-[#65B32E] px-8 py-4 rounded-2xl">
                  <div className="text-xs uppercase font-bold text-gray-500">Votre Numéro de Dossier</div>
                  <div className="text-2xl sm:text-3xl font-mono font-extrabold text-[#073317] mt-1">
                    {regSuccessDossier.dossierNumber}
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  Notre équipe commerciale et pédagogique vous contactera sous 24h avec le programme détaillé et votre
                  devis.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/${SITE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                      `Bonjour DUO Formation, je viens d'enregistrer le dossier ${regSuccessDossier.dossierNumber} (${regSuccessDossier.nomComplet}) pour : ${regSuccessDossier.programme}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Confirmer sur WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setRegSuccessDossier(null)}
                    className="px-6 py-3 rounded-xl bg-[#073317] text-white font-bold text-sm hover:bg-[#65B32E] transition-colors cursor-pointer"
                  >
                    Effectuer une autre demande
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleInscriptionSubmit}
                className="space-y-5 bg-white p-6 sm:p-8 rounded-2xl border border-emerald-950/10"
              >
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-600 mb-2">Vous êtes : *</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRegForm({ ...regForm, profil: 'Entreprise' })}
                      className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${
                        regForm.profil === 'Entreprise'
                          ? 'border-[#073317] bg-emerald-50 text-[#073317]'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-200'
                      }`}
                    >
                      <Building2 className="w-5 h-5 text-[#65B32E]" />
                      <span>Entreprise / Organisme</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegForm({ ...regForm, profil: 'Particulier' })}
                      className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${
                        regForm.profil === 'Particulier'
                          ? 'border-[#073317] bg-emerald-50 text-[#073317]'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-200'
                      }`}
                    >
                      <User className="w-5 h-5 text-[#65B32E]" />
                      <span>Particulier / Participant</span>
                    </button>
                  </div>
                </div>

                {regForm.profil === 'Entreprise' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#F7FAF7] border border-emerald-100">
                    <div className="sm:col-span-2">
                      <label htmlFor="reg-entreprise" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                        Nom de l'Entreprise / Organisme *
                      </label>
                      <input
                        id="reg-entreprise"
                        required
                        type="text"
                        value={regForm.entreprise}
                        onChange={(e) => setRegForm({ ...regForm, entreprise: e.target.value })}
                        placeholder="Ex: Société Tunisienne d'Industrie"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-nb" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                        Nb. Participants *
                      </label>
                      <input
                        id="reg-nb"
                        required
                        type="number"
                        min="1"
                        value={regForm.nbParticipants}
                        onChange={(e) => setRegForm({ ...regForm, nbParticipants: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="reg-nom" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                      Nom *
                    </label>
                    <input
                      id="reg-nom"
                      required
                      type="text"
                      value={regForm.nom}
                      onChange={(e) => setRegForm({ ...regForm, nom: e.target.value })}
                      placeholder="Votre nom"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-prenom" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                      Prénom *
                    </label>
                    <input
                      id="reg-prenom"
                      required
                      type="text"
                      value={regForm.prenom}
                      onChange={(e) => setRegForm({ ...regForm, prenom: e.target.value })}
                      placeholder="Votre prénom"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-fonction" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                      Fonction / Poste
                    </label>
                    <input
                      id="reg-fonction"
                      type="text"
                      value={regForm.fonction}
                      onChange={(e) => setRegForm({ ...regForm, fonction: e.target.value })}
                      placeholder="Ex: Resp. RH, Ingénieur..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="reg-tel" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                      Téléphone (WhatsApp) *
                    </label>
                    <input
                      id="reg-tel"
                      required
                      type="tel"
                      value={regForm.telephone}
                      onChange={(e) => setRegForm({ ...regForm, telephone: e.target.value })}
                      placeholder="Ex: 54 123 456"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                      Email Professionnel / Personnel *
                    </label>
                    <input
                      id="reg-email"
                      required
                      type="email"
                      value={regForm.email}
                      onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      placeholder="exemple@entreprise.tn"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="reg-prog" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                      Séminaire, Formation ou Assistance *
                    </label>
                    <select
                      id="reg-prog"
                      value={regForm.programme}
                      onChange={(e) => setRegForm({ ...regForm, programme: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm font-semibold text-[#073317] focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                    >
                      {programs.map((item) => (
                        <option key={item.id} value={item.title}>
                          [{item.category}] {item.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="reg-format" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                      Format Souhaité *
                    </label>
                    <select
                      id="reg-format"
                      value={regForm.formatSouhaite}
                      onChange={(e) => setRegForm({ ...regForm, formatSouhaite: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                    >
                      <option value="Séminaire / Inter-entreprise">Séminaire / Inter-entreprise</option>
                      <option value="Intra-entreprise (Dans vos locaux / Hôtel)">
                        Intra-entreprise (Sur-mesure)
                      </option>
                      <option value="Assistance & Conseil (TFP / Événement)">
                        Assistance &amp; Conseil (TFP / Événement)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-message" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                    Précisions sur votre besoin (Dates souhaitées, ville, financement TFP...)
                  </label>
                  <textarea
                    id="reg-message"
                    rows={3}
                    value={regForm.message}
                    onChange={(e) => setRegForm({ ...regForm, message: e.target.value })}
                    placeholder="Décrivez vos attentes ou posez vos questions..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={regSubmitting}
                  className="w-full py-4 rounded-2xl bg-[#073317] hover:bg-[#65B32E] text-white font-extrabold text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {regSubmitting ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Enregistrement en cours...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-5 h-5 text-[#8ED448]" />
                      <span>
                        {regForm.profil === 'Entreprise'
                          ? 'Envoyer ma Demande de Devis'
                          : 'Valider mon Inscription'}
                      </span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
