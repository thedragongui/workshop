import { Outlet } from 'react-router-dom';
import { CookieConsentBanner } from '@/components/common/CookieConsentBanner';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useCookieConsent } from '@/hooks/useCookieConsent';

export const AppLayout = () => {
  const { status, acceptConsent, declineConsent } = useCookieConsent();

  return (
    <div className="app-layout">
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>
      <Header />
      <main id="main-content" className="app-main">
        <Outlet />
      </main>
      <Footer />
      <CookieConsentBanner status={status} onAccept={acceptConsent} onDecline={declineConsent} />
    </div>
  );
};
