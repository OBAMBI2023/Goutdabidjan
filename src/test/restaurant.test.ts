import { describe, expect, it } from 'vitest';
import { cartTotal, products } from '@/lib/restaurant';
describe('Restaurant prices and promotion', () => {
  it('prices attiéké at 3500 FCFA', () => expect(products.find(p => p.id === 'attieke')?.price).toBe(3500));
  it('prices poulet and alloco at 3000 FCFA', () => expect(products.find(p => p.id === 'poulet')?.price).toBe(3000));
  it('prices placali at 4000 FCFA', () => expect(products.find(p => p.id === 'placali')?.price).toBe(4000));
  it('calculates total using selected quantities', () => expect(cartTotal([{ id: 'attieke', quantity: 2 }, { id: 'poulet', quantity: 1 }])).toBe(10000));
  it('applies the 20 percent menu reduction', () => expect(cartTotal([{ id: 'placali', quantity: 1 }], true)).toBe(3200));
});
