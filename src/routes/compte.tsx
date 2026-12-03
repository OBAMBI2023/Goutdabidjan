import { createFileRoute } from '@tanstack/react-router';
import { AccountScreen } from '@/components/restaurant-ui';
export const Route = createFileRoute('/compte')({
  head: () => ({ meta: [{ title: 'Mon compte | Le Goût d’Abidjan' }, { name: 'description', content: 'Gérez vos informations et retrouvez votre espace gourmand.' }, { property: 'og:title', content: 'Mon compte | Le Goût d’Abidjan' }, { property: 'og:description', content: 'Gérez vos informations et retrouvez votre espace gourmand.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: AccountScreen,
});
