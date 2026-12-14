---
title: 'Politica sui Cookie'
description: 'Dettagli su chiavi tecniche localStorage/sessionStorage, analytics cookieless e cookie facoltativi opt-in su tommasoscalici.dev.'
---

Ultimo aggiornamento: 13 Dicembre 2026

La presente Cookie Policy spiega come **tommasoscalici.dev** utilizza l’archiviazione locale del browser (`localStorage` / `sessionStorage`), gli analytics cookieless e i cookie facoltativi.

## 1. Archiviazione Tecnica (Essenziale — Nessun Consenso Richiesto)

Queste chiavi vengono salvate localmente nel browser esclusivamente per ricordare preferenze dell’interfaccia e la tua scelta privacy:

| Chiave               | Storage          | Finalità                                                              | Durata                         |
| :------------------- | :--------------- | :-------------------------------------------------------------------- | :----------------------------- |
| `theme`              | `localStorage`   | Memorizza il tema chiaro/scuro                                        | Persistente finché non rimossa |
| `lang`               | `localStorage`   | Memorizza la lingua preferita (`en` / `it`)                           | Persistente finché non rimossa |
| `user-consent`       | `localStorage`   | Memorizza le scelte granulari (`analytics`, `marketing`, `updatedAt`) | **180 giorni (6 mesi)**        |
| `lang-switch-scroll` | `sessionStorage` | Mantiene la posizione di scroll al cambio lingua                      | Sessione scheda corrente       |
| `lang-switch-hash`   | `sessionStorage` | Mantiene l’ancora di sezione al cambio lingua                         | Sessione scheda corrente       |

## 2. Analytics Cookieless

- **Cloudflare Web Analytics (RUM):** Rileva metriche aggregate di traffico e prestazioni senza installare cookie né identificativi personali nel browser.

## 3. Cookie Analitici Facoltativi (Solo Opt-In)

- **Google Analytics 4 (GA4):** Attivato **solo** previo consenso esplicito agli Analitici. Può impostare cookie di prima parte come `_ga` e `_ga_*` per statistiche aggregate con personalizzazione annunci disattivata.

## 4. Cookie di Marketing e Profilazione (Solo Opt-In e Landing Musicali)

Queste tecnologie **non** vengono mai caricate sul portfolio principale, su `/uses/` o su `/apps/*`. Possono essere attivate **esclusivamente** su `/prog`, `/lofi` e `/jrpg` previo consenso esplicito Marketing:

- **Meta Pixel (`_fbp`, `_fbc`):** Misura portata ed efficacia delle campagne musicali.
- **TikTok Pixel (`_ttp`, `_tt_enable_cookie`):** Misura le conversioni per campagne TikTok.
- **`traffic_origin` (`sessionStorage`):** Scritto **solo dopo** il consenso Marketing per isolare l’attribuzione Meta vs TikTok nella scheda corrente.

## 5. Gestione e Revoca delle Preferenze

- **Controllo sul sito:** Clicca su **Preferenze Cookie** nel footer (o sull’icona cookie nell’header) in qualsiasi momento per verificare, accettare o revocare il consenso.
- **Pulizia automatica:** La revoca rimuove immediatamente i cookie di tracciamento (`_ga*`, `_gid`, `_gat`, `_fbp`, `_fbc`, `_ttp`, `_tt_enable_cookie`) e `sessionStorage.traffic_origin`.
- **Impostazioni del browser:** Puoi sempre gestire o cancellare cookie e storage direttamente dalle impostazioni del browser.

## 6. Contatti

Per domande su cookie o privacy scrivi a <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a>. Consulta anche la <a href="/it/privacy-policy/">Informativa sulla Privacy</a>.
