import { createFileRoute } from '@tanstack/react-router';
import { ConfirmationScreen } from '@/components/restaurant-ui';
export const Route = createFileRoute('/confirmation')({
  head: () => ({ meta: [{ title: 'Commande confirmée | Le Goût d’Abidjan' }, { name: 'description', content: 'Retrouvez la confirmation de votre commande au Goût d’Abidjan.' }, { property: 'og:title', content: 'Commande confirmée | Le Goût d’Abidjan' }, { property: 'og:description', content: 'Retrouvez la confirmation de votre commande au Goût d’Abidjan.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: ConfirmationScreen,
});
