import { PageMeta } from '@/components/common/PageMeta';
import { challenges } from '@/data/challenges';
import { Link } from 'react-router-dom';

export const ChallengeHubPage = () => {
  return (
    <div className="page">
      <PageMeta title="Defis - Escape Game Montpellier" description="Liste des defis touristiques a relever dans l'escape game numerique." />
      <header className="page-header">
        <p className="page-header__eyebrow">Choisir un defi</p>
        <h1>Trois lieux, trois enigmes, un objectif commun</h1>
        <p>
          Selectionnez un lieu montpellierien pour lancer votre enquete. Chaque defi contient des indices numeriques,
          historiques et geographiques a assembler.
        </p>
      </header>
      <section className="card-grid">
        {challenges.map((challenge) => (
          <article key={challenge.slug} className="card">
            <h2>{challenge.title}</h2>
            <p className="card__meta">{challenge.location} - {challenge.estimatedTime}</p>
            <p>{challenge.summary}</p>
            <ul className="bullet-list">
              {challenge.learningFocus.map((focus) => (
                <li key={focus}>{focus}</li>
              ))}
            </ul>
            <div className="card__actions">
              <Link to={`/experience/challenges/${challenge.slug}`} className="btn btn--ghost">
                Voir les details
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
