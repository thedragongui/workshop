import type { ReactNode } from 'react';

type DataProtectionNoticeProps = {
  children?: ReactNode;
};

export const DataProtectionNotice = ({ children }: DataProtectionNoticeProps) => {
  return (
    <section className="data-protection">
      <h2>Notre engagement RGPD</h2>
      <p>
        Le jeu collecte uniquement les donnees necessaires au pilotage pedagogique. Aucune information personnelle sur les
        eleves n'est enregistree sans accord explicite.
      </p>
      <ul>
        <li>Collecte limitee au nom d'equipe, nombre de participants et email encadrant.</li>
        <li>Les donnees sont hebergees en Europe et supprimees apres l'escape game.</li>
        <li>Chaque enseignant peut demander la suppression immediate de ses donnees.</li>
      </ul>
      {children}
    </section>
  );
};
