"use client";

/** Lien « Gérer les cookies » : rouvre le bandeau pour modifier ou retirer le consentement. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("open-cookie-consent"))}
      style={{ background: "none", border: 0, padding: 0, color: "inherit", font: "inherit", cursor: "pointer" }}
    >
      Gérer les cookies
    </button>
  );
}
