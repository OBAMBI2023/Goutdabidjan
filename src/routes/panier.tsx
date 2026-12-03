import { createFileRoute } from '@tanstack/react-router';
import { CartScreen } from '@/components/restaurant-ui';
export const Route = createFileRoute('/panier')({
  head: () => ({ meta: [{ title: 'Mon panier | Le Goût d’Abidjan' }, { name: 'description', content: 'Retrouvez vos plats, ajustez les quantités et préparez votre commande.' }, { property: 'og:title', content: 'Mon panier | Le Goût d’Abidjan' }, { property: 'og:description', content: 'Retrouvez vos plats, ajustez les quantités et préparez votre commande.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: CartScreen,
});
