# 🔥 Grill Gas Calculator - Apple Style

Ein eleganter Grill-Gas-Rechner im Apple Design System, der dir hilft zu berechnen, wie lange du mit deinem restlichen Gas noch grillen kannst.

![Grill Gas App Screenshot](https://via.placeholder.com/800x400/007AFF/FFFFFF?text=Grill+Gas+App)

## ✨ Features

- 🎨 **Apple Design System** - Modernes, elegantes Design im Apple-Stil
- 📱 **Responsive Design** - Funktioniert perfekt auf Desktop, Tablet und Smartphone
- ⚡ **Schnelle Berechnung** - Sofortige Ergebnisse bei Eingabeänderungen
- 🔧 **Anpassbare Profile** - Verschiedene Grillmodelle vorkonfiguriert
- 🌡️ **Umgebungsfaktoren** - Berücksichtigt Temperatur und Windverhältnisse
- 💾 **Lokale Speicherung** - Deine Einstellungen werden gespeichert

## 🚀 Quick Start

### 1. Template verwenden
Klicken Sie auf "Use this template" → "Create a new repository"

### 2. Lokal entwickeln
```bash
# Repository klonen
git clone https://github.com/IHR-USERNAME/grill-gas-app.git
cd grill-gas-app

# Dependencies installieren
npm install

# Entwicklungsserver starten
npm run dev
```

### 3. Auf Netlify deployen
1. Verbinden Sie Ihr GitHub Repository mit Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy!

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/IHR-USERNAME/grill-gas-app)

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + Custom Apple-Style CSS
- **Icons**: Emoji (🔥)
- **Deployment**: Netlify Ready

## 📱 Screenshots

### Desktop
![Desktop Screenshot](https://via.placeholder.com/800x600/F2F2F7/000000?text=Desktop+View)

### Mobile
![Mobile Screenshot](https://via.placeholder.com/400x800/F2F2F7/000000?text=Mobile+View)

## 🎯 Funktionen

### Gasflaschen-Berechnung
- Unterstützt 5kg, 8kg, 11kg und benutzerdefinierte Gasflaschen
- Automatische Taragewicht-Berechnung
- Echtzeit-Restgas-Anzeige

### Grillprofile
- Vorkonfigurierte Weber-Grillmodelle
- Anpassbare Brenneranzahl und Leistung
- Effizienzfaktoren

### Erweiterte Optionen
- Außentemperatur-Berücksichtigung
- Windverhältnisse (Kein Wind, Leicht, Mäßig, Stark)
- Anpassbare Gasverbrauchsparameter

## 🔧 Entwicklung

### Projektstruktur
```
src/
├── components/          # React-Komponenten
│   ├── CalculatorView.jsx
│   ├── ProfilesView.jsx
│   └── SettingsView.jsx
├── lib/                # Geschäftslogik
│   ├── models.js       # Datenmodelle
│   ├── calculator.js   # Berechnungslogik
│   └── utils.js        # Hilfsfunktionen
├── App.jsx             # Haupt-App-Komponente
├── App.css             # Apple-Style CSS
└── main.jsx            # Entry Point
```

### Verfügbare Scripts
```bash
npm run dev      # Entwicklungsserver starten
npm run build    # Production Build erstellen
npm run preview  # Build lokal testen
npm run lint     # Code-Qualität prüfen
```

### Anpassung

#### Farben ändern
Bearbeiten Sie die CSS-Variablen in `src/App.css`:
```css
:root {
  --primary: #007AFF;     /* Apple Blue */
  --secondary: #34C759;   /* Apple Green */
  --background: #F2F2F7;  /* Apple Light Gray */
}
```

#### Neue Grillprofile hinzufügen
Bearbeiten Sie `src/lib/models.js`:
```javascript
static getPredefinedProfiles() {
  return [
    new GrillProfile('Ihr Grill', 'Modell', brenner, leistung),
    // ...
  ];
}
```

## 📄 Lizenz

MIT License - siehe [LICENSE](LICENSE) für Details.

## 🤝 Beitragen

1. Fork das Repository
2. Erstellen Sie einen Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Committen Sie Ihre Änderungen (`git commit -m 'Add some AmazingFeature'`)
4. Pushen Sie zum Branch (`git push origin feature/AmazingFeature`)
5. Öffnen Sie eine Pull Request

## 📞 Support

Bei Fragen oder Problemen öffnen Sie bitte ein [Issue](https://github.com/IHR-USERNAME/grill-gas-app/issues).

---

**Erstellt mit ❤️ und dem Apple Design System**

