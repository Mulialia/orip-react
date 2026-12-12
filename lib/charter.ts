import type { SignatureCapture } from './types';

/**
 * Synchronous deterministic 64-hex hash suitable for client & server verification
 * without Node-only crypto imports in browser bundles.
 */
export function computeDeterministicHash(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  let h3 = 0x85ebca6b;
  let h4 = 0xc2b2ae35;

  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193);
    h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b);
    h3 = Math.imul(h3 ^ (ch * 31), 0xc2b2ae35);
    h4 = Math.imul(h4 ^ (ch ^ (i << 3)), 0x27d4eb2f);
  }

  const toHex = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  const first = `${toHex(h1)}${toHex(h2)}${toHex(h3)}${toHex(h4)}`;
  const second = `${toHex(h1 ^ h3)}${toHex(h2 ^ h4)}${toHex(h3 ^ h1)}${toHex(h4 ^ h2)}`;
  return `${first}${second}`;
}

export function normalizeKenyaPhone(raw: string): { valid: boolean; normalized: string; error?: string } {
  const digits = raw.replace(/[\s\-()]/g, '');
  let cleaned = digits;
  if (cleaned.startsWith('+')) {
    cleaned = cleaned.slice(1);
  }
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    cleaned = `254${cleaned.slice(1)}`;
  }
  if (/^254[17]\d{8}$/.test(cleaned)) {
    return { valid: true, normalized: `+${cleaned}` };
  }
  return {
    valid: false,
    normalized: raw,
    error: 'Enter a valid Kenyan mobile number (e.g. +254712345678 or 0712345678).',
  };
}

/**
 * Privacy threshold rule (Spec §6.1 A2 & §6.3 C6):
 * Counts strictly between 1 and 4 display as "Fewer than 5" to prevent re-identification.
 */
export function formatPrivacyCount(count: number, lang: 'en' | 'sw' = 'en'): string {
  if (count > 0 && count < 5) {
    return lang === 'sw' ? 'Chini ya 5' : 'Fewer than 5';
  }
  return count.toLocaleString('en-KE');
}

export function maskNationalId(idNumber: string): string {
  const clean = idNumber.replace(/\D/g, '');
  if (clean.length < 4) return '****';
  return `${'*'.repeat(Math.max(4, clean.length - 3))}${clean.slice(-3)}`;
}

export function validateSignatureCapture(
  existing: SignatureCapture[],
  candidateName: string,
  nationalId: string,
  clientUuid: string
): { valid: boolean; error?: string; idHash?: string; maskedId?: string } {
  if (!candidateName.trim() || candidateName.trim().length < 3) {
    return { valid: false, error: 'Supporter full name is required (at least 3 characters).' };
  }
  const cleanId = nationalId.replace(/\D/g, '');
  if (cleanId.length < 6 || cleanId.length > 10) {
    return { valid: false, error: 'Enter a valid Kenyan National ID or Passport number (6–10 digits).' };
  }
  if (existing.some((s) => s.clientUuid === clientUuid)) {
    return { valid: false, error: 'Duplicate offline capture UUID ignored (idempotent).' };
  }
  const idHash = computeDeterministicHash(`ke-id:${cleanId}`);
  if (existing.some((s) => s.nationalIdHash === idHash)) {
    return { valid: false, error: 'Duplicate ID detected: this supporter is already recorded in your drive.' };
  }
  return {
    valid: true,
    idHash,
    maskedId: maskNationalId(cleanId),
  };
}
