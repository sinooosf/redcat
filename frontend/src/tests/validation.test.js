import { describe, it, expect } from 'vitest';
import { validateContact } from '../lib/validation.js';

const ok = { name: 'Sara', restaurant_name: 'Chez Sara', phone: '+212 600 123 456', message: 'We want REDCAT please.' };

describe('validateContact', () => {
  it('accepts valid input and trims it', () => {
    const r = validateContact({ ...ok, name: '  Sara  ' });
    expect(r.valid).toBe(true);
    expect(r.values.name).toBe('Sara');
  });
  it('reports every empty field', () => {
    const r = validateContact({});
    expect(Object.keys(r.errors)).toEqual(['name', 'restaurant_name', 'phone', 'message']);
  });
  it.each(['abc', '12', '+++', '1234567890123456789'])('rejects phone %s', (phone) => {
    expect(validateContact({ ...ok, phone }).errors.phone).toBeTruthy();
  });
  it.each(['0612345678', '+212 6 00 12 34 56', '(555) 123-4567'])('accepts phone %s', (phone) => {
    expect(validateContact({ ...ok, phone }).errors.phone).toBeUndefined();
  });
  it('enforces message length', () => {
    expect(validateContact({ ...ok, message: 'short' }).errors.message).toBeTruthy();
    expect(validateContact({ ...ok, message: 'x'.repeat(2001) }).errors.message).toBeTruthy();
  });
});
