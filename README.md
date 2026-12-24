# PONG / ARENA

Eine responsive Pong-Spieleseite mit Offline-Bots und Online-Multiplayer.

## Funktionen
- Cleanes, dunkles Arcade-UI
- Offline gegen vier Bot-Schwierigkeiten: Einfach, Normal, Schwer, Experte
- Online-Spiel über WebSocket-Räume und teilbare Raum-Codes
- Touch-Steuerung sowie W/S und Pfeiltasten
- Einstellbares Spielziel (5, 7, 11 oder 15 Punkte)

## Lokal starten
1. [Node.js](https://nodejs.org/) installieren (Version 18 oder neuer).
2. Im Projektordner ein Terminal öffnen.
3. `npm install`
4. `npm start`
5. `http://localhost:8080` öffnen? Der Server ist nur der WebSocket-Server. Die Website separat öffnen, z. B. `index.html` im Browser oder mit einem lokalen Static-Server.

Für bequemes lokales Testen: `npx serve .` in einem zweiten Terminal starten und die angezeigte Website-Adresse öffnen. In der Online-Ansicht als Server-Adresse `ws://localhost:8080` eintragen.

## Auf GitHub veröffentlichen
1. Neues GitHub-Repository erstellen.
2. `index.html`, `style.css` und `app.js` hochladen.
3. Repository → **Settings → Pages** → Deploy from a branch → `main` / `/root`.
4. Die Website ist dann über GitHub Pages erreichbar.

## Online-Multiplayer veröffentlichen
GitHub Pages hostet nur die statische Website. Für den dauerhaften WebSocket-Server brauchst du zusätzlich einen Node.js-Host, z. B. Render oder Railway.

### Beispiel mit Render
1. Das komplette Repository zu GitHub pushen.
2. Bei Render einen **New Web Service** mit dem Repository erstellen.
3. Runtime: Node; Build Command: `npm install`; Start Command: `npm start`.
4. Nach dem Deploy die Render-Adresse verwenden und `https://` in `wss://` ändern, z. B. `wss://dein-dienst.onrender.com`.
5. Diese Adresse in der Website unter **Online → Server-Adresse** eintragen.

## Wichtig
- Beide Spieler müssen dieselbe Server-Adresse und denselben Raum-Code verwenden.
- Leeres Raum-Code-Feld erstellt einen neuen zufälligen Raum. Der zweite Spieler gibt den angezeigten Code ein.
- Der aktuelle Prototyp ist ein kleines Demo-Projekt. Vor einem öffentlichen Launch solltest du Rate-Limits, Eingabevalidierung, Reconnect-Handling, Server-Logs und Missbrauchsschutz ergänzen.
- Für GitHub Pages funktioniert der Offline-Modus direkt. Online benötigt den separat deployten WebSocket-Server.
