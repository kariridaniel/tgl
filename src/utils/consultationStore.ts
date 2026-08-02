export interface ConsultationItem {
  id: string;
  type: 'Portfolio Inquiry' | 'Site Visit Tour' | 'General Consultation';
  name: string;
  phone: string;
  email?: string;
  locationOrProperty?: string;
  budgetOrDate?: string;
  format?: string;
  notes?: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Archived';
}

const STORAGE_KEY = 'tgl_consultations_data';

export const getStoredConsultations = (): ConsultationItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading consultations', e);
    return [];
  }
};

export const saveConsultation = (item: Omit<ConsultationItem, 'id' | 'createdAt' | 'status'>): ConsultationItem => {
  const newItem: ConsultationItem = {
    ...item,
    id: `consult_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    createdAt: new Date().toLocaleString(),
    status: 'New',
  };

  const current = getStoredConsultations();
  const updated = [newItem, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Error saving consultation', e);
  }
  return newItem;
};

export const markConsultationStatus = (id: string, status: 'New' | 'Contacted' | 'Archived'): ConsultationItem[] => {
  const current = getStoredConsultations();
  const updated = current.map((item) => (item.id === id ? { ...item, status } : item));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Error updating status', e);
  }
  return updated;
};

export const clearAllConsultations = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Error clearing consultations', e);
  }
};

export const buildWhatsAppLink = (consultation: Partial<ConsultationItem>): string => {
  const phone = '254723998043';
  const text = `*NEW CONSULTATION INQUIRY - TGL Real Estate*
👤 *Client Name:* ${consultation.name || 'Not provided'}
📞 *Phone:* ${consultation.phone || 'Not provided'}
📧 *Email:* ${consultation.email || 'N/A'}
📍 *Area / Property:* ${consultation.locationOrProperty || 'General'}
💰 *Budget / Date:* ${consultation.budgetOrDate || 'N/A'}
🏷️ *Inquiry Type:* ${consultation.type || 'Consultation'}

_Sent via TGL Real Estate Web Portal_`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};
