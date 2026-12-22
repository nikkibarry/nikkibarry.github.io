import { expect, test } from 'vitest';
import { formatMonth, formatValidity, labels } from '../src/lib/dates';

test('formatMonth formats YYYY-MM as short month and year', () => {
  expect(formatMonth('2025-10')).toBe('Oct 2025');
  expect(formatMonth('2012-06')).toBe('Jun 2012');
});

test('formatValidity returns an empty string when there is no expiry', () => {
  expect(formatValidity(null, new Date('2026-12-22'))).toBe('');
});

test('formatValidity says "Valid until" for a future date', () => {
  expect(formatValidity('2027-08-19', new Date('2026-12-22'))).toBe('Valid until Aug 2027');
});

test('formatValidity says "Expired" for a past date', () => {
  expect(formatValidity('2026-02-02', new Date('2026-12-22'))).toBe('Expired Feb 2026');
});

test('formatMonth does not shift to the previous month in any time zone', () => {
  expect(formatMonth('2025-01')).toBe('Jan 2025');
  expect(formatMonth('2025-01-01')).toBe('Jan 2025');
});

test('formatMonth uses the locale given', () => {
  expect(formatMonth('2025-10', 'de')).toMatch(/^Okt\.? 2025$/);
  expect(formatMonth('2025-10', 'fr')).toBe('oct. 2025');
});

test('formatValidity uses the labels object and the locale', () => {
  expect(formatValidity('2027-08-19', new Date('2026-12-22'), 'fr')).toBe('Valid until août 2027');
  expect(labels.present).toBe('Present');
});

test('formatValidity treats the whole expiry day as valid', () => {
  expect(formatValidity('2026-12-22', new Date('2026-12-22T23:00:00Z'))).toBe('Valid until Dec 2026');
  expect(formatValidity('2026-12-22', new Date('2026-12-23T00:00:01Z'))).toBe('Expired Dec 2026');
});
