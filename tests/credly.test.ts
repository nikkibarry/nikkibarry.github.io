import { expect, test } from 'vitest';
import fixture from './fixtures/credly-badges.json';
import { filterBadges, toBadge } from '../scripts/credly-lib';

test('filterBadges keeps the three certifications and drops the rest', () => {
  const kept = filterBadges(fixture.data);
  expect(kept.map((b) => b.key).sort()).toEqual(['aws-cloud-practitioner', 'aws-solutions-architect-associate', 'pcep']);
});

test('filterBadges drops Authorized Instructor and training badges', () => {
  const names = filterBadges(fixture.data).map((b) => b.raw.badge_template.name);
  expect(names.join('|')).not.toMatch(/Authorized Instructor|Training Badge/);
});

test('filterBadges throws when a certification is missing', () => {
  const withoutPcep = fixture.data.filter((b) => !b.badge_template.name.startsWith('[PCEP'));
  expect(() => filterBadges(withoutPcep)).toThrow(/pcep/);
});

test('toBadge builds the public Credly URL and local image path', () => {
  const [first] = filterBadges(fixture.data);
  const badge = toBadge(first);
  expect(badge.url).toBe(`https://www.credly.com/badges/${first.raw.id}`);
  expect(badge.image).toBe(`/badges/${first.key}.png`);
});
