import { createFileRoute } from '@tanstack/react-router';
import { FavoritesScreen } from '@/components/restaurant-ui';
export const Route = createFileRoute('/favoris')({
  head: () => ({ meta: [{ title: 'Mes favoris | Le Goût d’Abidjan' }, { name: 'description', content: 'Retrouvez tous vos plats ivoiriens préférés.' }, { property: 'og:title', content: 'Mes favoris | Le Goût d’Abidjan' }, { property: 'og:description', content: 'Retrouvez tous vos plats ivoiriens préférés.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: FavoritesScreen,
});
