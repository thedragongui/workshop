import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="app-footer__sections">
        <section>
          <h2>A propos</h2>
          <p>
            Escape game numerique pedagogique sur le tourisme a Montpellier. Concu pour les lyceens avec accompagnement
            enseignant.
          </p>
        </section>
        <section>
          <h2>Contact</h2>
          <ul>
            <li>Email referent : <a href="mailto:pedagogie@escapemtp.edu">pedagogie@escapemtp.edu</a></li>
            <li>Support technique : <a href="mailto:tech@escapemtp.edu">tech@escapemtp.edu</a></li>
          </ul>
        </section>
        <section>
          <h2>Avec RGPD</h2>
          <ul>
            <li><Link to="/privacy">Politique de confidentialite</Link></li>
            <li>Suppression des donnees sur demande</li>
            <li>Hebergement en Union europeenne</li>
          </ul>
        </section>
      </div>
      <p className="app-footer__legal">Copyright {currentYear} Escape MTP. Tous droits reserves.</p>
    </footer>
  );
};
