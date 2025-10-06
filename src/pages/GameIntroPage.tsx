import { PageMeta } from '@/components/common/PageMeta';
import { Link } from 'react-router-dom';

export const GameIntroPage = () => {
  return (
    <div className="page">
      <PageMeta
        title="Briefing - Escape Game Montpellier"
        description="Briefing narratif et objectifs pedagogiques du jeu d'evasion numerique a Montpellier."
      />
      <header className="page-header">
        <p className="page-header__eyebrow">Briefing equipe</p>
        <h1>Bienvenue a Montpellier, capitale du tourisme durable</h1>
        <p>
          Votre mission : aider l'office de tourisme a promouvoir une experience urbaine responsable et inclusive pour les
          visiteurs. Pour y parvenir, vous devrez cooperer, decouvrir les lieux clefs de la ville et comprendre leurs enjeux.
        </p>
      </header>
      <section className="page-section">
        <h2>Objectifs pedagogiques</h2>
        <ul className="bullet-list">
          <li>Comprendre les enjeux du tourisme durable dans une metropole mediterraneenne.</li>
          <li>Identifier les atouts patrimoniaux, culturels et economiques de Montpellier.</li>
          <li>Travailler en equipe pour resoudre des problemes complexes dans un temps limite.</li>
        </ul>
      </section>
      <section className="page-section">
        <h2>Materiel requis</h2>
        <ul className="bullet-list">
          <li>Un poste par equipe avec acces a Internet.</li>
          <li>Casques ou enceintes pour les contenus audio optionnels.</li>
          <li>Fiches papier pour prendre des notes et suivre les indices.</li>
        </ul>
      </section>
      <section className="cta-inline">
        <div>
          <h2>Passez a la mission</h2>
          <p>Decouvrez les lieux montpellieriens qui seront au coeur de votre aventure.</p>
        </div>
        <Link to="/experience/mission" className="btn">
          Voir le briefing mission
        </Link>
      </section>
    </div>
  );
};
