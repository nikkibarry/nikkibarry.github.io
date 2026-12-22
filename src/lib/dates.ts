/** Words shown next to dates. Translate here; no other file has date wording. */
export const labels = {
  validUntil: 'Valid until',
  expired: 'Expired',
  present: 'Present',
};

/**
 * "2025-10" -> "Oct 2025" (for the default locale "en").
 * Accepts "YYYY-MM" or "YYYY-MM-DD". Formats in UTC, so the result does not
 * depend on the time zone of the machine that builds the site.
 */
export function formatMonth(iso: string, locale = 'en'): string {
  const [year, month] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

/**
 * Validity text for a badge expiry date ("YYYY-MM-DD"), or '' when it never expires.
 * A badge counts as valid until the end of its expiry day in UTC.
 */
export function formatValidity(expiresAt: string | null, now: Date, locale = 'en'): string {
  if (!expiresAt) return '';
  const expired = new Date(`${expiresAt}T23:59:59Z`).getTime() < now.getTime();
  return `${expired ? labels.expired : labels.validUntil} ${formatMonth(expiresAt, locale)}`;
}
