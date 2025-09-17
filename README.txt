ISTRUZIONI RAPIDE

Contenuto della cartella:
- index.html : pagina principale
- styles.css : stile
- script.js : logica (login client-side, caricamento manifest.json)
- manifest.json : elenco materie e link alle dispense (modificare per aggiungere i vostri file)
- README.txt : questo file

Password di default: infermieri2025

Cambiare la password:
- Aprire script.js e sostituire la variabile 'hashedPassword' con l'hash SHA-256 della nuova password.
  Per ottenere l'hash puoi usare strumenti come 'sha256sum' o generatori online (attenzione a dove incolli la password).
  Esempio: lo SHA-256 di "infermieri2025" è già presente nel file.

Aggiungere dispense:
- Se ospiti il sito su GitHub Pages o Netlify, carica i tuoi PDF nella repo (es. cartella docs/) e poi modifica manifest.json inserendo i link diretti ai file.
- In alternativa puoi linkare PDF ospitati altrove (es. Google Drive con link pubblico, oppure server universitario).

Deploy gratuito:
- GitHub Pages: puoi pubblicare direttamente dal tuo repository (vedi documentazione ufficiale). 
- Netlify: offre drag-and-drop o collegamento al repo Git per deploy automatici.

Sicurezza:
- Questo sito usa autenticazione client-side (JavaScript). È comodo ma NON è sicuro per documenti sensibili. Per sicurezza reale usa un sistema con autenticazione server-side (es. Netlify Identity, Firebase Auth o un piccolo backend).

Buona fortuna!