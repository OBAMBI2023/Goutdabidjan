import { createFileRoute } from '@tanstack/react-router';
import { MenuScreen } from '@/components/restaurant-ui';
export const Route = createFileRoute('/menu')({
  validateSearch: (s: Record<string, unknown>): { q?: string; category?: string } => ({ ...(typeof s['q'] === 'string' ? { q: s['q'] } : {}), ...(typeof s['category'] === 'string' ? { category: s['category'] } : {}) }),
  head: () => ({ meta: [{ title: 'À la carte | Le Goût d’Abidjan' }, { name: 'description', content: 'Choisissez vos plats ivoiriens, grillades et poissons à la carte.' }, { property: 'og:title', content: 'À la carte | Le Goût d’Abidjan' }, { property: 'og:description', content: 'Découvrez notre carte et choisissez vos saveurs préférées.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: MenuPage,
});
function MenuPage() { const search = Route.useSearch(); return <MenuScreen key={`${search.q ?? ''}-${search.category ?? ''}`} {...search} />; }
