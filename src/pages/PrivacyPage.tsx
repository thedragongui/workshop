import { PageMeta } from '@/components/common/PageMeta';

export const PrivacyPage = () => {
  return (
    <div className="page">
      <PageMeta
        title="Confidentialite - Escape Game Montpellier"
        description="Politique de protection des donnees personnelles pour l'escape game montpellierain."
      />
      <header className="page-header">
        <p className="page-header__eyebrow">Protection des donnees</p>
        <h1>Politique de confidentialite</h1>
        <p>
          Cette application respecte le Reglement General sur la Protection des Donnees (RGPD) et applique une politique de
          minimisation par defaut.
        </p>
      </header>
      <section className="page-section">
        <h2>Donnees collecteess</h2>
        <ul className="bullet-list">
          <li>Nom d'equipe choisi par les eleves.</li>
          <li>Adresse email de l'enseignant referent.</li>
          <li>Nombre approximatif de lyceens participants.</li>
        </ul>
        <p>Aucune donnee de navigation ou de geolocalisation n'est enregistree.</p>
      </section>
      <section className="page-section">
        <h2>Finalites</h2>
        <p>Les donnees sont utilisees pour :</p>
        <ul className="bullet-list">
          <li>Communiquer les consignes aux enseignants.</li>
          <li>Suivre l'avancement pedagogique du scenario.</li>
          <li>Evaluer de maniere anonyme la difficulte des enigmes.</li>
        </ul>
      </section>
      <section className="page-section">
        <h2>Duree de conservation</h2>
        <p>
          Les informations sont conservees au maximum 30 jours apres la fin de l'escape game. Elles sont ensuite supprimees ou
          anonymisees.
        </p>
      </section>
      <section className="page-section">
        <h2>Vos droits</h2>
        <ul className="bullet-list">
          <li>Droit d'acces et de rectification.</li>
          <li>Droit a l'effacement et a la portabilite des donnees.</li>
          <li>Droit d'opposition au traitement.</li>
        </ul>
        <p>
          Contactez <a href="mailto:privacy@escapemtp.edu">privacy@escapemtp.edu</a> pour exercer vos droits. Reponse garantie
          sous 30 jours.
        </p>
      </section>
    </div>
  );
};
