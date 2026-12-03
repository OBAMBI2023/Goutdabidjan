import { createFileRoute } from '@tanstack/react-router';
import { CheckoutScreen } from '@/components/restaurant-ui';
export const Route = createFileRoute('/validation')({
  head: () => ({ meta: [{ title: 'Finaliser ma commande | Le Goût d’Abidjan' }, { name: 'description', content: 'Choisissez votre adresse et validez votre commande de démonstration.' }, { property: 'og:title', content: 'Finaliser ma commande | Le Goût d’Abidjan' }, { property: 'og:description', content: 'Choisissez votre adresse et validez votre commande de démonstration.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: CheckoutScreen,
});
