import { PageMeta } from '@/components/common/PageMeta';
import { Link } from 'react-router-dom';

const missionSteps = [
  {
    title: 'Observer la Place de la Comedie',
    description: 'Comprendre comment la place accueille des evenements touristiques tout en preservant le cadre historique.',
  },
  {
    title: 'Explorer le Musee Fabre',
    description: 'Identifier les services proposes aux visiteurs internationaux et leur mediation culturelle.',
  },
  {
    title: 'Analyser le quartier Antigone',
    description: 'Questionner le developpement urbain contemporain et sa mise en valeur dans la communication touristique.',
  },
];

export const MissionBriefPage = () => {
  return (
    <div className="page">
      <PageMeta title="Mission - Escape Game Montpellier" description="Briefing detaille des missions autour du tourisme montpellierien." />
      <header className="page-header">
        <p className="page-header__eyebrow">Mission 01</p>
        <h1>Faire rayonner le tourisme montpellierien</h1>
        <p>
          Votre equipe devient consultante pour l'office de tourisme. Au fil des enigmes, collectez des indices et proposez
          une feuille de route pour accueillir les visiteurs de demain.
        </p>
      </header>
      <section className="timeline">
        <h2>Itineraire de l'aventure</h2>
        <ol>
          {missionSteps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="page-section">
        <h2>Criteres de reussite</h2>
        <ul className="bullet-list">
          <li>Valider au moins deux indices par site pour debloquer la suite de l'enquete.</li>
          <li>Identifier des propositions concretes pour rendre le tourisme plus durable.</li>
          <li>Partager un mini compte-rendu avec votre enseignant a la fin du jeu.</li>
        </ul>
      </section>
      <section className="cta-inline">
        <div>
          <h2>Passer a l'action</h2>
          <p>Choisissez votre premier defi et lancez-vous dans l'escape game.</p>
        </div>
        <Link to="/experience/challenges" className="btn">
          Choisir un defi
        </Link>
      </section>
    </div>
  );
};
