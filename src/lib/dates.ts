const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2025-10" -> "Oct 2025". Accepts "YYYY-MM" or "YYYY-MM-DD". */
export function formatMonth(iso: string): string {
  const [year, month] = iso.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** Validity text for a badge expiry date ("YYYY-MM-DD"), or '' when it never expires. */
export function formatValidity(expiresAt: string | null, now: Date): string {
  if (!expiresAt) return '';
  const expired = new Date(`${expiresAt}T23:59:59Z`).getTime() < now.getTime();
  return `${expired ? 'Expired' : 'Valid until'} ${formatMonth(expiresAt)}`;
}
