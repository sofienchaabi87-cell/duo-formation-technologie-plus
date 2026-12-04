export const LOCAL_STORAGE_KEYS = {
  inscriptions: 'duo_formation_inscriptions_devis',
  messages: 'duo_formation_messages',
} as const;

export const readLocalList = <T>(key: string): T[] => {
  try {
    const raw = localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
};

export const writeLocalList = <T>(key: string, items: T[]): void => {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (err) {
    console.error('Erreur sauvegarde locale:', err);
  }
};

export const exportToCsv = (filename: string, headers: string[], rows: (string | number | undefined)[][]): void => {
  const escapeCell = (val: string | number | undefined): string => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };
  const csvContent =
    '\uFEFF' +
    [headers.map(escapeCell).join(';'), ...rows.map((r) => r.map(escapeCell).join(';'))].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
