import { createFileRoute } from '@tanstack/react-router';
import { AddressesScreen } from '@/components/restaurant-ui';
export const Route = createFileRoute('/adresses')({
  head: () => ({ meta: [{ title: 'Mes adresses | Le Goût d’Abidjan' }, { name: 'description', content: 'Sélectionnez votre adresse de livraison à Abidjan.' }, { property: 'og:title', content: 'Mes adresses | Le Goût d’Abidjan' }, { property: 'og:description', content: 'Sélectionnez votre adresse de livraison à Abidjan.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: AddressesScreen,
});
