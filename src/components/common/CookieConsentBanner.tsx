import { Link } from 'react-router-dom';
import type { CookieConsentStatus } from '@/hooks/useCookieConsent';

type CookieConsentBannerProps = {
  status: CookieConsentStatus;
  onAccept: () => void;
  onDecline: () => void;
};

export const CookieConsentBanner = ({ status, onAccept, onDecline }: CookieConsentBannerProps) => {
  if (status !== 'undecided') {
    return null;
  }

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Gestion du consentement aux cookies">
      <div>
        Nous utilisons des cookies uniquement pour conserver vos preferences de jeu. Aucun suivi publicitaire n'est active.
        Vous pouvez consulter notre <Link to="/privacy">politique de confidentialite</Link> pour en savoir plus.
      </div>
      <div className="cookie-banner__actions">
        <button type="button" className="btn btn--secondary" onClick={onDecline}>
          Refuser
        </button>
        <button type="button" className="btn" onClick={onAccept}>
          Accepter
        </button>
      </div>
    </div>
  );
};
