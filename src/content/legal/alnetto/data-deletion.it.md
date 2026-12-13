---
title: 'AlNetto - Cancellazione Dati'
description: 'Istruzioni passo-passo per eliminare definitivamente il tuo account AlNetto, i dati cloud UE e il database SQLite locale.'
---

Se desideri eliminare definitivamente il tuo account **AlNetto** e tutti i dati associati, segui le istruzioni qui sotto:

### Opzione 1: Cancellazione Account dall’App (Consigliata)

1. Apri **AlNetto** sul tuo dispositivo Android.
2. Vai su **Impostazioni → Account**.
3. Seleziona **Elimina Account** e conferma.

Al termine della conferma:

- La sessione Google viene terminata.
- Il tuo profilo utente e tutti i dati di spese e budget sincronizzati su **Google Cloud Firestore (`europe-west1`)** vengono eliminati in modo permanente.
- L’operazione è irreversibile.

### Opzione 2: Revoca Permessi Account Google

1. Visita la pagina <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Permessi di Terze Parti Account Google</a>.
2. Seleziona **AlNetto**.
3. Clicca su **Rimuovi accesso** / **Elimina collegamento**.

### Opzione 3: Richiesta Manuale via Email

Se non hai più accesso al dispositivo o all’app, scrivi a <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a> dall’indirizzo Google associato ad AlNetto chiedendo la rimozione definitiva dell’account e dei dati cloud.

<div class="not-prose border-primary/30 bg-primary/10 text-main mt-8 rounded-xl border p-4 text-sm leading-relaxed">
    <strong>Modalità Ospite e Dati SQLite Locali:</strong> Se usi AlNetto in Modalità Ospite senza Google Sign-In, tutti i dati risiedono esclusivamente sul dispositivo. Esegui prima un export manuale (JSON/CSV) se desideri conservarne una copia, poi elimina i record nell’app oppure disinstalla AlNetto per rimuovere ogni dato locale.
</div>
