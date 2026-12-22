import { expect, test } from 'vitest';
import { formatMonth, formatValidity } from '../src/lib/dates';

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
