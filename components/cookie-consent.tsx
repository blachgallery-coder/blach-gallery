"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

// Clé localStorage partagée avec le script de consentement par défaut (consent-default.tsx)
export const CONSENT_STORAGE_KEY = "blach-cookie-consent";

type ConsentChoice = "granted" | "denied";

// gtag doit recevoir un objet `arguments` (pas un tableau) pour être lu par gtag.js
function gtag(..._args: unknown[]): void {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function readChoice(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // stockage indisponible (navigation privée stricte) : le choix vaut pour la session
  }
}

// Retrait du consentement : supprime les cookies GA (_ga, _ga_XXXX) sur le domaine et le domaine parent
function clearGaCookies(): void {
  const host = window.location.hostname;
  const parent = host.split(".").slice(-2).join(".");
  document.cookie.split(";").forEach((entry) => {
    const name = entry.split("=")[0]?.trim() ?? "";
    if (!name.startsWith("_ga")) return;
    const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = expired;
    document.cookie = `${expired}; domain=${host}`;
    document.cookie = `${expired}; domain=.${parent}`;
  });
}

const bannerStyle: CSSProperties = {
  position: "fixed",
  left: "1rem",
  right: "1rem",
  bottom: "1rem",
  zIndex: 9999,
  maxWidth: "40rem",
  margin: "0 auto",
  padding: "1rem 1.25rem",
  background: "#000",
  color: "#fff",
  border: "1px solid #fff",
  fontFamily: "inherit",
  fontSize: "0.9rem",
  lineHeight: 1.5
};

const buttonStyle: CSSProperties = {
  flex: "1 1 0",
  padding: "0.6rem 1rem",
  background: "transparent",
  color: "#fff",
  border: "1px solid #fff",
  font: "inherit",
  fontWeight: 600,
  cursor: "pointer"
};

/**
 * Bandeau cookies + Google Analytics 4 (Consent Mode v2, mode « basique ») :
 * le tag GA n'est chargé qu'après un clic sur « Accepter ».
 */
export function CookieConsent({ gaId }: { gaId: string }) {
  // undefined = pas encore lu (évite un flash du bandeau au rendu serveur)
  const [choice, setChoice] = useState<ConsentChoice | null | undefined>(undefined);
  // Dernier choix enregistré, conservé quand le bandeau est rouvert
  const [previous, setPrevious] = useState<ConsentChoice | null>(null);

  useEffect(() => {
    const stored = readChoice();
    setPrevious(stored);
    setChoice(stored);
    // Rouvre le bandeau (lien « Gérer les cookies ») ; GA reste actif tant que rien n'est refusé
    const reopen = () => setChoice(null);
    window.addEventListener("open-cookie-consent", reopen);
    return () => window.removeEventListener("open-cookie-consent", reopen);
  }, []);

  const decide = (value: ConsentChoice) => {
    saveChoice(value);
    const wasGranted = previous === "granted";
    gtag("consent", "update", { analytics_storage: value });
    if (value === "denied") {
      clearGaCookies();
      // GA déjà chargé dans la page : rechargement pour le décharger complètement
      if (wasGranted) {
        window.location.reload();
        return;
      }
    }
    setPrevious(value);
    setChoice(value);
  };

  return (
    <>
      {previous === "granted" ? <GoogleAnalytics gaId={gaId} /> : null}
      {choice === null ? (
        <div role="dialog" aria-live="polite" aria-label="Cookies" style={bannerStyle}>
          <p style={{ margin: "0 0 0.75rem" }}>
            Nous utilisons des cookies de mesure d&apos;audience (Google Analytics) uniquement avec votre
            accord. Vous pouvez accepter ou refuser.
          </p>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button type="button" style={buttonStyle} onClick={() => decide("denied")}>
              Refuser
            </button>
            <button type="button" style={buttonStyle} onClick={() => decide("granted")}>
              Accepter
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
