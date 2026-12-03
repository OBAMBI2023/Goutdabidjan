import { createFileRoute } from '@tanstack/react-router';
import { DetailScreen } from '@/components/restaurant-ui';
import { products } from '@/lib/restaurant';
export const Route = createFileRoute('/plat/$id')({
  head: ({ params }) => { const p = products.find(p => p.id === params.id); const title = `${p?.name ?? 'Plat indisponible'} | Le Goût d’Abidjan`; const description = p?.description ?? 'Découvrez les spécialités du Goût d’Abidjan.'; return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; },
  component: DishPage,
});
function DishPage() { const { id } = Route.useParams(); return <DetailScreen key={id} id={id} />; }
