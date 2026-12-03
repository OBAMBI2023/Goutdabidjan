import { createFileRoute } from '@tanstack/react-router';
import { OrdersScreen } from '@/components/restaurant-ui';
export const Route = createFileRoute('/commandes')({
  head: () => ({ meta: [{ title: 'Mes commandes | Le Goût d’Abidjan' }, { name: 'description', content: 'Consultez vos commandes et leur suivi de démonstration.' }, { property: 'og:title', content: 'Mes commandes | Le Goût d’Abidjan' }, { property: 'og:description', content: 'Consultez vos commandes et leur suivi de démonstration.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: OrdersScreen,
});
