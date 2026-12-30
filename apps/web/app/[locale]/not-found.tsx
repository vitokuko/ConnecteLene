import { NotFoundContent } from '@/components/NotFoundContent';
import { PublicChrome } from '@/components/PublicChrome';

/** Pour un `notFound()` levé par une page (stories à venir). Les adresses inconnues passent par global-not-found. */
export default function NotFound() {
  return (
    <PublicChrome>
      <NotFoundContent />
    </PublicChrome>
  );
}
