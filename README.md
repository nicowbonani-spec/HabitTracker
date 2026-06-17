# Streaks — Habit Tracker (Android / Capacitor)

GitHub-Style Habit Tracker mit Streaks, Wochenzielen, Heatmap und Auswertung.
Web-Stack: einzelne `www/index.html` (HTML/CSS/JS) → über **Capacitor** zur Android-App.

Die App speichert alles lokal auf dem Gerät (localStorage), funktioniert offline (Service Worker)
und braucht **keine Kamera- oder Sonderberechtigungen**.

---

## Die fertige APK bekommen

### Weg A — GitHub Actions (empfohlen, ohne Android Studio)
Der zuverlässigste Weg. Dein Rechner muss nichts installiert haben.

1. Auf GitHub ein neues, leeres Repository anlegen (z. B. `streaks`).
2. Den Inhalt dieses Ordners hochladen (Web-Oberfläche: "uploading an existing file",
   oder per Git push). `node_modules` NICHT mit hochladen (ist in `.gitignore`).
3. Nach dem Push startet automatisch der Workflow **Build Android APK**
   (Tab **Actions** im Repo). Dauer: ca. 3–5 Minuten.
4. Workflow-Lauf öffnen → unten unter **Artifacts** liegt `streaks-debug-apk`.
   Herunterladen, entpacken → `app-debug.apk`.
5. APK aufs Handy schieben, antippen, "aus unbekannter Quelle installieren" erlauben → fertig.

Kein Build gestartet? Tab **Actions → Build Android APK → Run workflow** manuell auslösen.

### Weg B — Lokal mit Android Studio
1. `npm install`
2. `npx cap sync android`
3. `npx cap open android` (öffnet Android Studio) → Run, oder
   `cd android && ./gradlew assembleDebug`
   → APK unter `android/app/build/outputs/apk/debug/app-debug.apk`

### Weg C — PWABuilder (am schnellsten, gar kein Build-Setup)
Weil die App eine vollwertige PWA ist:
1. `www/` auf einen Static-Host legen (Vercel, Netlify, GitHub Pages).
2. Auf https://www.pwabuilder.com die URL eingeben → **Package for stores → Android**
   → APK herunterladen.

---

## Projektstruktur
- `www/` — die komplette App (index.html, manifest.json, sw.js, Icons)
- `android/` — generiertes Capacitor-Android-Projekt (Gradle)
- `capacitor.config.ts` — App-ID `ch.nicobonani.streaks`, dunkler Hintergrund, Notification-Config
- `.github/workflows/build-apk.yml` — automatischer APK-Build

## Hinweis zur Signierung
Der Workflow baut eine **Debug-APK** (mit Debug-Key signiert) — perfekt zum Installieren
und Testen auf dem eigenen Handy. Für den Play Store brauchst du einen Release-Keystore
und `assembleRelease`; sag Bescheid, dann ergänze ich das.
