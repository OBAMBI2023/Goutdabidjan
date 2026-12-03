import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { cartTotal, type CartItem, type Order } from '@/lib/restaurant';

type State = { cart: CartItem[]; favorites: string[]; addresses: string[]; address: string; profile: { name: string; phone: string; email: string }; orders: Order[]; promotion: boolean };
const initial: State = { cart: [], favorites: [], addresses: ['Cocody, Riviera Palmeraie'], address: 'Cocody, Riviera Palmeraie', profile: { name: '', phone: '', email: '' }, orders: [], promotion: false };
type Store = { state: State; ready: boolean; update: (change: Partial<State>) => void; add: (id: string, quantity?: number) => void; quantity: (id: string, value: number) => void; favorite: (id: string) => void; placeOrder: (payment: string, note: string) => string };
const Context = createContext<Store | null>(null);
export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem('abidjan-restaurant-v1'); if (raw) { const data = JSON.parse(raw) as State; if (Array.isArray(data.cart) && Array.isArray(data.orders) && Array.isArray(data.addresses) && Array.isArray(data.favorites)) setState({ ...initial, ...data }); } } catch { /* Fall back to the empty demonstration state. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem('abidjan-restaurant-v1', JSON.stringify(state)); }, [state, ready]);
  const update = (change: Partial<State>) => setState(s => ({ ...s, ...change }));
  const add = (id: string, count = 1) => setState(s => ({ ...s, cart: s.cart.some(i => i.id === id) ? s.cart.map(i => i.id === id ? { ...i, quantity: i.quantity + count } : i) : [...s.cart, { id, quantity: count }] }));
  const quantity = (id: string, value: number) => setState(s => ({ ...s, cart: value <= 0 ? s.cart.filter(i => i.id !== id) : s.cart.map(i => i.id === id ? { ...i, quantity: value } : i) }));
  const favorite = (id: string) => setState(s => ({ ...s, favorites: s.favorites.includes(id) ? s.favorites.filter(f => f !== id) : [...s.favorites, id] }));
  const placeOrder = (payment: string, note: string) => {
    if (!state.cart.length) return '';
    const id = `ABJ-${Date.now().toString().slice(-6)}`;
    const order: Order = { id, items: state.cart.map(i => ({ ...i })), total: cartTotal(state.cart, state.promotion), address: state.address, date: new Date().toISOString(), status: 0, payment, note };
    setState(s => ({ ...s, orders: [order, ...s.orders], cart: [], promotion: false }));
    return id;
  };
  return <Context.Provider value={{ state, ready, update, add, quantity, favorite, placeOrder }}>{children}</Context.Provider>;
}
export function useRestaurant() { const store = useContext(Context); if (!store) throw new Error('RestaurantProvider is required'); return store; }
