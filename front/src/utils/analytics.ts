// Google Analytics, chargé uniquement après l'accord du visiteur (voir hooks/useConsent.ts).
export const MEASUREMENT_ID = 'G-5KLJL689VT';

const SCRIPT_URL = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
const DISABLE_FLAG = `ga-disable-${MEASUREMENT_ID}` as const;

declare global {
  interface Window {
    dataLayer?: unknown[];
    [DISABLE_FLAG]?: boolean;
  }
}

let isLoaded = false;

export function startAnalytics(cookieLifetimeSeconds: number) {
  window[DISABLE_FLAG] = false;
  if (isLoaded) return;
  isLoaded = true;

  const dataLayer = (window.dataLayer ??= []);
  // gtag.js ne lit que de vrais objets `arguments` : un tableau serait ignoré en silence.
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID, {
    cookie_expires: cookieLifetimeSeconds,
    cookie_update: false,
    // Mesure d'audience seulement : pas de croisement avec les services publicitaires.
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = SCRIPT_URL;
  document.head.append(script);
}

export function stopAnalytics() {
  window[DISABLE_FLAG] = true;
  deleteAnalyticsCookies();
}

function deleteAnalyticsCookies() {
  const names = document.cookie
    .split('; ')
    .map((cookie) => cookie.split('=')[0])
    .filter((name) => name.startsWith('_ga'));
  // Google pose ses cookies sur le domaine parent : on les efface aux deux niveaux.
  const { hostname } = window.location;
  for (const name of names) {
    for (const domain of ['', `; domain=.${hostname.replace(/^www\./, '')}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}
