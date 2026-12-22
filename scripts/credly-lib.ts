export interface RawBadge {
  id: string;
  expires_at_date: string | null;
  badge_template: { name: string; image_url: string };
}

export interface Badge {
  key: string;
  id: string;
  name: string;
  url: string;
  image: string;
  expiresAt: string | null;
}

interface Match {
  key: string;
  matches: (name: string) => boolean;
}

/** The only badges shown on the site. Authorized Instructor and training badges are skipped. */
const WANTED: Match[] = [
  { key: 'aws-solutions-architect-associate', matches: (n) => n === 'AWS Certified Solutions Architect – Associate' },
  { key: 'aws-cloud-practitioner', matches: (n) => n === 'AWS Certified Cloud Practitioner' },
  { key: 'pcep', matches: (n) => n.startsWith('[PCEP') },
];

export function filterBadges(raw: RawBadge[]): { key: string; raw: RawBadge }[] {
  return WANTED.map(({ key, matches }) => {
    const found = raw.find((b) => matches(b.badge_template.name));
    if (!found) throw new Error(`Credly badge not found for "${key}"`);
    return { key, raw: found };
  });
}

export function toBadge({ key, raw }: { key: string; raw: RawBadge }): Badge {
  return {
    key,
    id: raw.id,
    name: raw.badge_template.name,
    url: `https://www.credly.com/badges/${raw.id}`,
    image: `/badges/${key}.png`,
    expiresAt: raw.expires_at_date ?? null,
  };
}
