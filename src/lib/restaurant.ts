import fish from '@/assets/attieke.jpg.asset.json';
import chicken from '@/assets/poulet.jpg.asset.json';
import stew from '@/assets/placali.jpg.asset.json';
import table from '@/assets/abidjan-table.jpg.asset.json';

export const images = { fish: fish.url, chicken: chicken.url, stew: stew.url, table: table.url };
export const categories = ['Plats ivoiriens', 'Grillades & Braises', 'Poissons & Fruits de mer', 'Spécialités africaines', 'Menus Express'];
export const products = [
  { id: 'attieke', name: 'Attiéké Poisson braisé', price: 3500, rating: '4,8', reviews: 362, category: 'Poissons & Fruits de mer', image: images.fish, description: 'Poisson braisé, attiéké et salade fraîche. Une spécialité incontournable de la cuisine ivoirienne.', ingredients: 'Poisson, semoule de manioc, tomates, oignons, citron', time: '25–35 min' },
  { id: 'poulet', name: 'Poulet Braisé + Alloco', price: 3000, rating: '4,7', reviews: 298, category: 'Grillades & Braises', image: images.chicken, description: 'Poulet mariné et braisé, accompagné de bananes plantains dorées. Généreux et plein de saveurs.', ingredients: 'Poulet, bananes plantains, épices, tomates', time: '25–35 min' },
  { id: 'placali', name: 'Placali Sauce Graine', price: 4000, rating: '4,9', reviews: 421, category: 'Spécialités africaines', image: images.stew, description: 'Placali fondant accompagné de sa sauce graine généreuse, préparée dans la tradition ivoirienne.', ingredients: 'Manioc, noix de palme, viande, épices', time: '30–40 min' },
];
export type Product = typeof products[number];
export type CartItem = { id: string; quantity: number };
export type Order = { id: string; items: CartItem[]; total: number; address: string; date: string; status: number; payment: string; note: string };
export const money = (value: number) => `${new Intl.NumberFormat('fr-FR').format(value)} FCFA`;
export const cartTotal = (cart: CartItem[], promotion = false) => Math.round(cart.reduce((sum, item) => sum + (products.find(p => p.id === item.id)?.price ?? 0) * item.quantity, 0) * (promotion ? 0.8 : 1));
export const statusLabels = ['Commande reçue', 'En préparation', 'En livraison', 'Livrée'];
export function matchesCategory(product: Product, category: string) {
  return !category || category === 'Tous' || product.category === category || category === 'Plats ivoiriens' || (category === 'Menus Express' && product.id === 'poulet');
}
