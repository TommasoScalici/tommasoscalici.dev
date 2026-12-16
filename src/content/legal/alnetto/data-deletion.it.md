---
title: 'AlNetto - Cancellazione Dati'
description: 'Istruzioni passo-passo per eliminare definitivamente il tuo account AlNetto, uscire dalla lista d’attesa PRO e rimuovere i dati cloud UE e locali.'
---

<p class="text-sm text-muted">Ultimo aggiornamento: 16 Dicembre 2026</p>

Se desideri eliminare definitivamente il tuo account **AlNetto**, uscire dalla lista d’attesa PRO o rimuovere i tuoi dati, segui le istruzioni qui sotto:

### Opzione 1: Cancellazione Account dall’App (Consigliata)

1. Apri **AlNetto** sul tuo dispositivo Android.
2. Vai su **Impostazioni → Account**.
3. Seleziona **Elimina Account** e completa la **ri-autenticazione Google recente** richiesta per sicurezza.

Al termine della conferma (l’operazione è irreversibile; esegui prima un export manuale in **JSON, CSV o `.xlsx`** se desideri conservarne una copia):

- La sessione Google viene chiusa e l’account Firebase Authentication viene eliminato definitivamente.
- Il tuo profilo utente e tutti i record sincronizzati in **`users/{uid}`** su **Google Cloud Firestore (`europe-west1`)** vengono eliminati in modo permanente.
- L’eventuale iscrizione alla lista d’attesa AlNetto PRO in **`pro_waitlist/{uid}`** (`europe-west1`) viene eliminata.
- Il database SQLite locale sul dispositivo viene azzerato.
- Tutti i promemoria locali programmati vengono cancellati e il widget della Schermata Home viene svuotato.

### Uscire solo dalla lista d’attesa PRO (senza eliminare l’account)

Se desideri soltanto annullare l’iscrizione alla lista d’attesa **AlNetto PRO** mantenendo intatti account e dati locali:

1. Apri il pannello **AlNetto PRO** nell’app.
2. Tocca **"Annulla iscrizione alla lista d’attesa"**.
3. Il record **`pro_waitlist/{uid}`** su `europe-west1` viene rimosso immediatamente.

### Opzione 2: Revoca Permessi Account Google

1. Visita la pagina <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Permessi di Terze Parti Account Google</a>.
2. Seleziona **AlNetto**.
3. Clicca su **Rimuovi accesso** / **Elimina collegamento**.

### Opzione 3: Richiesta Manuale via Email

Se non hai più accesso al dispositivo o all’app, scrivi a <a href="mailto:contact@tommasoscalici.dev">contact@tommasoscalici.dev</a> dall’indirizzo Google associato ad AlNetto chiedendo la rimozione definitiva dell’account e dei dati cloud.

La richiesta verrà evasa entro **30 giorni** dalla ricezione ai sensi dell’**Art. 12(3) GDPR**.

<div class="not-prose border-primary/30 bg-primary/10 text-main mt-8 rounded-xl border p-4 text-sm leading-relaxed">
    <strong>Modalità Ospite e Dati SQLite Locali:</strong> Se usi AlNetto in Modalità Ospite senza Google Sign-In, tutti i dati risiedono esclusivamente nella sandbox privata Android sul dispositivo (con <code>allowBackup="false"</code>). Esegui prima un export manuale non cifrato (<strong>JSON, CSV o Excel <code>.xlsx</code></strong>) se desideri conservarne una copia, poi elimina i record nell’app oppure disinstalla AlNetto per rimuovere ogni dato locale.
</div>
