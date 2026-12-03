# Historique

## 2026-12-03 — GA4 + consentement (NICO RÉZO)
- Audit : aucune trace GA/GTM/UA dans le code ; Vercel Analytics présent (conservé) ; pas de CSP ; pas de bandeau existant.
- Ajout @next/third-parties, Consent Mode v2 basique, bandeau Accepter/Refuser, lien « Gérer les cookies ».
- NEXT_PUBLIC_GA_ID dans .env.example (.env.local non versionné).
