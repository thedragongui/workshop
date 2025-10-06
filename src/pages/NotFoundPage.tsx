import { PageMeta } from '@/components/common/PageMeta';
import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="page page--center">
      <PageMeta title="Page introuvable - Escape Game Montpellier" description="La page demandee est introuvable." />
      <h1>Page introuvable</h1>
      <p>La ressource demandee n'existe pas ou a ete deplacee.</p>
      <Link to="/" className="btn">
        Retour a l'accueil
      </Link>
    </div>
  );
};
