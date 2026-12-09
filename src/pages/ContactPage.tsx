import React, { useState } from 'react';
import { Facebook, Globe, Instagram, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SITE_CONTACT } from '../data/catalogue';
import { submitContactMessage } from '../services/submissions';
import { ContactFormData } from '../types';

interface ContactPageProps {
  showToast: (message: string, type?: 'success' | 'error') => void;
}

const INITIAL_CONTACT_FORM: ContactFormData = {
  nom: '',
  email: '',
  telephone: '',
  sujet: '',
  message: '',
};

export const ContactPage: React.FC<ContactPageProps> = ({ showToast }) => {
  const [contactForm, setContactForm] = useState<ContactFormData>(INITIAL_CONTACT_FORM);
  const [contactSubmitting, setContactSubmitting] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitting(true);
    try {
      await submitContactMessage(contactForm);
      setContactForm(INITIAL_CONTACT_FORM);
      showToast('Votre message a bien été transmis à notre équipe !');
    } catch (err) {
      console.error('Erreur envoi message:', err);
      showToast("Erreur lors de l'envoi du message.", 'error');
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div className="page-enter">
      <PageHeader
        badge="Contact & Assistance"
        title="Contactez DUO Formation & Technologie Plus"
        description="Besoin d'organiser un séminaire, de planifier une formation courte durée ou d'un accompagnement TFP ? Contactez notre équipe directement."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-16 lg:py-20 bg-[#F7FAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-emerald-950/10 shadow-2xs">
                <div className="w-11 h-11 rounded-xl bg-[#65B32E] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-gray-500">Téléphones &amp; WhatsApp</div>
                  <div className="text-sm sm:text-base font-extrabold text-[#073317] mt-0.5 flex flex-wrap gap-x-2">
                    {SITE_CONTACT.phones.map((p, idx) => (
                      <React.Fragment key={p.href}>
                        <a href={p.href} className="hover:text-[#65B32E] transition-colors">
                          {p.display}
                        </a>
                        {idx < SITE_CONTACT.phones.length - 1 && <span className="text-gray-400">/</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-emerald-950/10 shadow-2xs">
                <div className="w-11 h-11 rounded-xl bg-[#073317] text-[#8ED448] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase text-gray-500">Email Officiel</div>
                  <a
                    href={`mailto:${SITE_CONTACT.email}`}
                    className="text-sm font-bold text-[#073317] hover:text-[#65B32E] break-all"
                  >
                    {SITE_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-emerald-950/10 shadow-2xs">
                <div className="w-11 h-11 rounded-xl bg-[#073317] text-[#8ED448] flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-gray-500">Site Web &amp; Réseaux</div>
                  <a
                    href={SITE_CONTACT.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[#073317] hover:text-[#65B32E] transition-colors"
                  >
                    {SITE_CONTACT.websiteDisplay}
                  </a>
                  <div className="flex flex-wrap gap-3 mt-1.5 text-xs font-semibold text-gray-600">
                    <a
                      href={SITE_CONTACT.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                    >
                      <Facebook className="w-3.5 h-3.5 text-blue-600" />
                      <span>{SITE_CONTACT.facebookLabel}</span>
                    </a>
                    <a
                      href={SITE_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:text-pink-600 transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-pink-600" />
                      <span>{SITE_CONTACT.instagramLabel}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-emerald-950/10 shadow-2xs">
                <div className="w-11 h-11 rounded-xl bg-[#073317] text-[#8ED448] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-gray-500">Adresse</div>
                  <p className="text-sm font-bold text-[#073317] mt-0.5">{SITE_CONTACT.address}</p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-emerald-950/10 bg-white shadow-2xs">
                <iframe
                  title="Localisation DUO Formation & Technologie Plus — 86 Avenue Habib Bourguiba, Ariana"
                  src="https://www.google.com/maps?q=86+Avenue+Habib+Bourguiba,+Ariana+2080,+Tunisie&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-56 border-0"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-emerald-950/10 shadow-sm space-y-4"
              >
                <h2 className="text-xl font-extrabold text-[#073317] mb-2">Message Rapide / Assistance</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    aria-label="Votre Nom ou Entreprise"
                    value={contactForm.nom}
                    onChange={(e) => setContactForm({ ...contactForm, nom: e.target.value })}
                    placeholder="Votre Nom / Entreprise *"
                    className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                  />
                  <input
                    required
                    type="tel"
                    aria-label="Votre Téléphone"
                    value={contactForm.telephone}
                    onChange={(e) => setContactForm({ ...contactForm, telephone: e.target.value })}
                    placeholder="Téléphone *"
                    className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="email"
                    aria-label="Votre Adresse Email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="Adresse Email *"
                    className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                  />
                  <input
                    required
                    type="text"
                    aria-label="Objet du message"
                    value={contactForm.sujet}
                    onChange={(e) => setContactForm({ ...contactForm, sujet: e.target.value })}
                    placeholder="Objet (Séminaire, Intra, TFP...) *"
                    className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                  />
                </div>
                <textarea
                  required
                  rows={4}
                  aria-label="Votre message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Votre message..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                />
                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#073317] hover:bg-[#65B32E] text-white font-bold px-7 py-3.5 rounded-xl transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{contactSubmitting ? 'Envoi...' : 'Envoyer le message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
