# Einkaufsliste – installierbare App

Web-App (PWA) für eine gemeinsame Einkaufsliste. Die Daten liegen in einer eigenen
Google-Tabelle und werden über ein eigenes Google Apps Script gelesen und gespeichert.

Der Link zur Liste steht **nicht** in diesem Repository. Er wird beim ersten Start
eingegeben und nur auf dem Gerät gespeichert.

- `index.html` – Einrichtung; zeigt bei älteren Skripten (vor Version 4) die Google-Seite an
- `app.html` – die App selbst, startet auch ohne Internet
- `manifest.webmanifest`, `sw.js`, Symbole – machen die Seite installierbar und offline nutzbar
