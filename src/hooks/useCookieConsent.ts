import { useCallback, useEffect, useState } from 'react';

export type CookieConsentStatus = 'accepted' | 'declined' | 'undecided';

const CONSENT_STORAGE_KEY = 'escape-game:cookie-consent';

const getInitialStatus = (): CookieConsentStatus => {
  if (typeof window === 'undefined') {
    return 'undecided';
  }

  const storedValue = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (storedValue === 'accepted' || storedValue === 'declined') {
    return storedValue;
  }

  return 'undecided';
};

export const useCookieConsent = () => {
  const [status, setStatus] = useState<CookieConsentStatus>(getInitialStatus);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (status === 'undecided') {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return;
    }

    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  }, [status]);

  const acceptConsent = useCallback(() => setStatus('accepted'), []);
  const declineConsent = useCallback(() => setStatus('declined'), []);
  const resetConsent = useCallback(() => setStatus('undecided'), []);

  return {
    status,
    acceptConsent,
    declineConsent,
    resetConsent,
  };
};

