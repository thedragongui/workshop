import { PageMeta } from '@/components/common/PageMeta';
import { findChallengeBySlug } from '@/data/challenges';
import { Link, Navigate, useParams } from 'react-router-dom';

export const ChallengeDetailPage = () => {
  const { slug } = useParams();
  const challenge = slug ? findChallengeBySlug(slug) : undefined;

  if (!challenge) {
    return <Navigate to="/experience/challenges" replace />;
  }

  return (
    <div className="page">
      <PageMeta title={`${challenge.title} - Escape Game Montpellier`} description={challenge.summary} />
      <header className="page-header">
        <p className="page-header__eyebrow">Defi</p>
        <h1>{challenge.title}</h1>
        <p className="page-header__meta">{challenge.location} - {challenge.estimatedTime}</p>
        <p>{challenge.description}</p>
      </header>
      <section className="page-section">
        <h2>Competences travaillees</h2>
        <ul className="bullet-list">
          {challenge.learningFocus.map((focus) => (
            <li key={focus}>{focus}</li>
          ))}
        </ul>
      </section>
      <section className="page-section">
        <h2>Accessibilite</h2>
        <p>{challenge.accessibility}</p>
      </section>
      <section className="cta-inline">
        <div>
          <h2>Coordonner votre equipe</h2>
          <p>Enregistrez votre equipe pour notifier l'enseignant et preparer le suivi pedagogique.</p>
        </div>
        <Link to="/team/register" className="btn">
          Formulaire d'inscription
        </Link>
      </section>
    </div>
  );
};
