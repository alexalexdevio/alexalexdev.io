import { cn } from './cn';

describe('cn', () => {
  it('join class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('skips falsy values', () => {
    expect(cn('a', false, undefined, null, '', 'b')).toBe('a b');
  });

  it('supports conditional objects', () => {
    expect(cn('a', { b: true, c: false })).toBe('a b');
  });

  it('resolves tailwind conflits (last wins)', () => {
    expect(cn('px-5', 'px-7')).toBe('px-7');
  });
});
