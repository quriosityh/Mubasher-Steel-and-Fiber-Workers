export interface QuoteInput {
  item: string;
  area: string;
  size?: string;
  when?: string;
  note?: string;
}

/**
 * Normalize a Pakistani/international phone number into digits-only format for wa.me links.
 * Examples:
 * - "0300-1234567" -> "923001234567"
 * - "+92 300 1234567" -> "923001234567"
 * - "923001234567" -> "923001234567"
 */
export function normalizeWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) {
    throw new Error('WhatsApp number is empty after removing non-digits.');
  }
  if (digits.startsWith('00')) {
    return digits.slice(2);
  }
  if (digits.startsWith('92')) {
    return digits;
  }
  if (digits.startsWith('0') && digits.length >= 10 && digits.length <= 12) {
    return `92${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Normalize a phone number into a tel: href (e.g. "tel:+923001234567").
 */
export function normalizeTelHref(raw: string): string {
  return `tel:+${normalizeWhatsAppDigits(raw)}`;
}

/**
 * Build a safe, encoded wa.me URL.
 */
export function buildWhatsAppUrl(digits: string, message: string): string {
  const cleanDigits = normalizeWhatsAppDigits(digits);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}

export function buildGreetingMessage(businessName: string): string {
  return `Assalam-o-Alaikum, I found ${businessName} online and would like an estimate for metalwork in Lahore.`;
}

export function buildProjectInquiryMessage(title: string, area?: string): string {
  const suffix = area ? ` (${area})` : '';
  return `Assalam-o-Alaikum, I saw your project "${title}"${suffix} and would like to ask about similar work.`;
}

export function buildQuoteMessage(input: QuoteInput): string {
  const lines = [
    'Assalam-o-Alaikum, I would like a quote for metalwork:',
    `Item: ${input.item.trim()}`,
    `Area: ${input.area.trim()}`,
  ];

  if (input.size?.trim()) {
    lines.push(`Approximate size: ${input.size.trim()}`);
  }
  if (input.when?.trim()) {
    lines.push(`When needed: ${input.when.trim()}`);
  }
  if (input.note?.trim()) {
    lines.push(`Note: ${input.note.trim()}`);
  }

  lines.push('');
  lines.push('Please attach a photo of the space or a reference design.');

  return lines.join('\n');
}
