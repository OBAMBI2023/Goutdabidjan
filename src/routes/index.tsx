import { createFileRoute } from '@tanstack/react-router';
import { HomeScreen } from '@/components/restaurant-ui';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'Accueil | Le Goût d’Abidjan' }, { name: 'description', content: 'Découvrez les plats ivoiriens, grillades et spécialités du Goût d’Abidjan.' }, { property: 'og:title', content: 'Accueil | Le Goût d’Abidjan' }, { property: 'og:description', content: 'Découvrez les plats ivoiriens, grillades et spécialités du Goût d’Abidjan.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: HomeScreen,
});
