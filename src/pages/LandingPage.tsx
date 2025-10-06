import { PageMeta } from '@/components/common/PageMeta';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Explorer Montpellier',
    description:
      'Decouvrez les quartiers emblematiques de la ville a travers des enigmes historiques et des curiosites touristiques.',
  },
  {
    title: 'Competences transversales',
    description:
      'Travail en equipe, esprit critique et cooperation sont au coeur du scenario pense pour les lyceens.',
  },
  {
    title: 'Respect du RGPD',
    description:
      'Donnees minimales, transparence et droit a l\'oubli integres des la conception de l\'experience numerique.',
  },
];

export const LandingPage = () => {
  return (
    <div className="page">
      <PageMeta
        title="Escape Game Montpellier - Accueil"
        description="Escape game pedagogique pour lyceens a Montpellier. Parcours touristique numerique conforme RGPD."
      />
      <section className="hero">
        <div>
          <p className="hero__eyebrow">Projet pedagogique numerique</p>
          <h1>Escape game sur le tourisme a Montpellier</h1>
          <p className="hero__description">
            Une aventure immersive pour decouvrir la richesse culturelle de Montpellier tout en developpant les competences
            des lyceens.
          </p>
          <div className="hero__actions">
            <Link to="/experience/briefing" className="btn">
              Commencer le briefing
            </Link>
            <Link to="/team/register" className="btn btn--ghost">
              Preparer ma classe
            </Link>
          </div>
        </div>
        <div className="hero__illustration">
          <p className="hero__badge">Montpellier City Tour</p>
          <ul>
            <li>Place de la Comedie</li>
            <li>Musee Fabre</li>
            <li>Quartier Antigone</li>
          </ul>
        </div>
      </section>
      <section className="feature-grid">
        {features.map((feature) => (
          <article key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>
      <section className="cta-block">
        <h2>Pret a vivre l\'aventure ?</h2>
        <p>
          Le scenario a ete concu avec des enseignants montpellieriens et respecte les recommandations RGPD pour le suivi des
          eleves.
        </p>
        <Link to="/experience/challenges" className="btn">
          Decouvrir les defis
        </Link>
      </section>
    </div>
  );
};
