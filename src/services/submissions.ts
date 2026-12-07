import { createInscriptionApi, createMessageApi } from '../lib/apiClient';
import { isMysqlApiConfigured } from '../lib/apiConfig';
import { isFirebaseConfigured } from '../lib/firebaseConfig';
import { LOCAL_STORAGE_KEYS, readLocalList, writeLocalList } from '../lib/storage';
import {
  ContactFormData,
  ContactMessageRecord,
  InscriptionFormData,
  InscriptionRecord,
} from '../types';

export const submitInscriptionRequest = async (
  formData: InscriptionFormData
): Promise<{ dossierNumber: string }> => {
  if (isMysqlApiConfigured) {
    const res = await createInscriptionApi(formData);
    return { dossierNumber: res.dossierNumber };
  }

  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const currentYear = new Date().getFullYear();
  const dossierNumber = `DUO-${currentYear}-${randomDigits}`;

  const newRecordData = {
    ...formData,
    dossierNumber,
    status: 'En attente' as const,
    createdAt: Date.now(),
    createdDateStr: new Date().toLocaleString('fr-TN'),
  };

  if (isFirebaseConfigured) {
    const { addPublicDocument } = await import('../lib/firebase');
    await addPublicDocument('inscriptions_devis', newRecordData);
  } else {
    const existing = readLocalList<InscriptionRecord>(LOCAL_STORAGE_KEYS.inscriptions);
    const created: InscriptionRecord = {
      id: `local-${Date.now()}-${randomDigits}`,
      ...newRecordData,
    };
    writeLocalList(LOCAL_STORAGE_KEYS.inscriptions, [created, ...existing]);
  }

  return { dossierNumber };
};

export const submitContactMessage = async (formData: ContactFormData): Promise<void> => {
  if (isMysqlApiConfigured) {
    await createMessageApi(formData);
    return;
  }

  const newMessageData = {
    ...formData,
    status: 'Nouveau' as const,
    createdAt: Date.now(),
    createdDateStr: new Date().toLocaleString('fr-TN'),
  };

  if (isFirebaseConfigured) {
    const { addPublicDocument } = await import('../lib/firebase');
    await addPublicDocument('messages', newMessageData);
  } else {
    const existing = readLocalList<ContactMessageRecord>(LOCAL_STORAGE_KEYS.messages);
    const created: ContactMessageRecord = {
      id: `local-msg-${Date.now()}`,
      ...newMessageData,
    };
    writeLocalList(LOCAL_STORAGE_KEYS.messages, [created, ...existing]);
  }
};
