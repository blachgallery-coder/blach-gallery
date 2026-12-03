import Script from "next/script";

// Doit correspondre à CONSENT_STORAGE_KEY dans cookie-consent.tsx
const STORAGE_KEY = "blach-cookie-consent";

// Google Consent Mode v2 : tout est refusé par défaut, avant tout tag Google
const consentDefault = `
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
try {
  if (window.localStorage.getItem('${STORAGE_KEY}') === 'granted') {
    gtag('consent', 'update', { analytics_storage: 'granted' });
  }
} catch (e) {}
`;

export function ConsentDefault() {
  return (
    <Script id="consent-default" strategy="beforeInteractive">
      {consentDefault}
    </Script>
  );
}
