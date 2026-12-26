import type { AdmissionEnquiryInput, ContactEnquiryInput } from './validation';

export type PersistenceMode = 'webhook' | 'ephemeral';

export interface StoredAdmissionEnquiry {
  id: string;
  referenceNumber: string;
  status: 'NEW';
  submittedAt: string;
  persisted: boolean;
  persistenceMode: PersistenceMode;
  persistenceNotice: string;
  payload: AdmissionEnquiryInput;
}

export interface StoredContactEnquiry {
  id: string;
  referenceNumber: string;
  status: 'OPEN';
  submittedAt: string;
  persisted: boolean;
  persistenceMode: PersistenceMode;
  persistenceNotice: string;
  payload: ContactEnquiryInput;
}

const EPHEMERAL_NOTICE =
  'Validated and received by the Next.js server without a connected database or webhook. Configure ENQUIRY_WEBHOOK_URL to persist submissions permanently.';

const WEBHOOK_NOTICE =
  'Validated and forwarded to the configured external enquiry storage endpoint.';

// Ephemeral in-memory buffer for single-process local inspection only.
const ephemeralAdmissionBuffer: StoredAdmissionEnquiry[] = [];
const ephemeralContactBuffer: StoredContactEnquiry[] = [];

async function forwardToWebhook(
  kind: 'admission' | 'contact',
  record: StoredAdmissionEnquiry | StoredContactEnquiry
): Promise<boolean> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(process.env.ENQUIRY_WEBHOOK_SECRET
        ? { 'X-Webhook-Secret': process.env.ENQUIRY_WEBHOOK_SECRET }
        : {}),
    },
    body: JSON.stringify({ kind, ...record }),
  });

  if (!response.ok) {
    throw new Error(`External enquiry storage responded with status ${response.status}`);
  }
  return true;
}

export async function saveAdmissionEnquiry(
  payload: AdmissionEnquiryInput
): Promise<StoredAdmissionEnquiry> {
  const now = new Date();
  const year = now.getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const baseRecord: StoredAdmissionEnquiry = {
    id: `adm-${now.getTime()}`,
    referenceNumber: `SRKM-ADM-${year}-${suffix}`,
    status: 'NEW',
    submittedAt: now.toISOString(),
    persisted: false,
    persistenceMode: 'ephemeral',
    persistenceNotice: EPHEMERAL_NOTICE,
    payload,
  };

  const forwarded = await forwardToWebhook('admission', baseRecord);
  if (forwarded) {
    return {
      ...baseRecord,
      persisted: true,
      persistenceMode: 'webhook',
      persistenceNotice: WEBHOOK_NOTICE,
    };
  }

  ephemeralAdmissionBuffer.unshift(baseRecord);
  if (ephemeralAdmissionBuffer.length > 50) {
    ephemeralAdmissionBuffer.pop();
  }
  return baseRecord;
}

export async function saveContactEnquiry(
  payload: ContactEnquiryInput
): Promise<StoredContactEnquiry> {
  const now = new Date();
  const year = now.getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const baseRecord: StoredContactEnquiry = {
    id: `cnt-${now.getTime()}`,
    referenceNumber: `SRKM-CNT-${year}-${suffix}`,
    status: 'OPEN',
    submittedAt: now.toISOString(),
    persisted: false,
    persistenceMode: 'ephemeral',
    persistenceNotice: EPHEMERAL_NOTICE,
    payload,
  };

  const forwarded = await forwardToWebhook('contact', baseRecord);
  if (forwarded) {
    return {
      ...baseRecord,
      persisted: true,
      persistenceMode: 'webhook',
      persistenceNotice: WEBHOOK_NOTICE,
    };
  }

  ephemeralContactBuffer.unshift(baseRecord);
  if (ephemeralContactBuffer.length > 50) {
    ephemeralContactBuffer.pop();
  }
  return baseRecord;
}
