import { useState, useEffect } from 'react';
import { GasBottle, GrillProfile, CalculationParameters } from './lib/models.js';
import { GrillTimeCalculator } from './lib/calculator.js';
import './App.css';

// Komponenten importieren
import CalculatorView from './components/CalculatorView.jsx';
import ProfilesView from './components/ProfilesView.jsx';
import SettingsView from './components/SettingsView.jsx';

function App() {
  // State für die aktive Ansicht
  const [activeView, setActiveView] = useState('calculator');
  
  // State für die Gasflasche
  const [gasBottle, setGasBottle] = useState(new GasBottle('5kg', 10.0));
  
  // State für das Grillprofil
  const [grillProfile, setGrillProfile] = useState(GrillProfile.getPredefinedProfiles()[4]); // Weber Spirit E-310
  
  // State für die Berechnungsparameter
  const [parameters, setParameters] = useState(new CalculationParameters(2, 0.75));
  
  // State für die Grillprofile
  const [profiles, setProfiles] = useState(GrillProfile.getPredefinedProfiles());
  
  // State für die Einstellungen
  const [settings, setSettings] = useState({
    gasConsumptionPerKWh: GrillTimeCalculator.DEFAULT_GAS_CONSUMPTION_PER_KWH
  });
  
  // State für das Berechnungsergebnis
  const [result, setResult] = useState(null);
  
  // State für erweiterte Optionen
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  
  // State für Fehlermeldungen
  const [error, setError] = useState('');

  // Berechne das Ergebnis, wenn sich die Eingaben ändern
  useEffect(() => {
    calculateResult();
  }, [gasBottle, grillProfile, parameters, settings]);

  // Funktion zur Berechnung des Ergebnisses
  const calculateResult = () => {
    try {
      // Berechne das Ergebnis
      const calculationResult = GrillTimeCalculator.calculateRemainingTime(
        gasBottle,
        grillProfile,
        parameters,
        settings.gasConsumptionPerKWh
      );
      
      setResult(calculationResult);
      setError('');
    } catch (err) {
      setError('Fehler bei der Berechnung: ' + err.message);
    }
  };

  // Funktion zum Aktualisieren der Gasflasche
  const updateGasBottle = (type, currentWeight, tareWeight = null) => {
    setGasBottle(new GasBottle(type, currentWeight, tareWeight));
  };

  // Funktion zum Aktualisieren des Grillprofils
  const updateGrillProfile = (profileId) => {
    const profile = profiles.find(p => p.id === profileId);
    if (profile) {
      setGrillProfile(profile);
      
      // Setze die Anzahl der aktiven Brenner zurück, wenn sie größer als die Anzahl der Brenner im neuen Profil ist
      if (parameters.activeBurners > profile.totalBurners) {
        setParameters(new CalculationParameters(
          profile.totalBurners,
          parameters.powerSetting,
          parameters.outsideTemperature,
          parameters.windCondition
        ));
      }
    }
  };

  // Funktion zum Aktualisieren der Berechnungsparameter
  const updateParameters = (activeBurners, powerSetting, outsideTemperature = null, windCondition = null) => {
    setParameters(new CalculationParameters(activeBurners, powerSetting, outsideTemperature, windCondition));
  };

  // Funktion zum Hinzufügen eines Grillprofils
  const addProfile = (profile) => {
    const newProfiles = [...profiles, profile];
    setProfiles(newProfiles);
  };

  // Funktion zum Aktualisieren eines Grillprofils
  const updateProfile = (profileId, updatedProfile) => {
    const newProfiles = profiles.map(p => p.id === profileId ? updatedProfile : p);
    setProfiles(newProfiles);
    
    // Aktualisiere das aktuelle Grillprofil, wenn es das aktualisierte Profil ist
    if (grillProfile.id === profileId) {
      setGrillProfile(updatedProfile);
    }
  };

  // Funktion zum Löschen eines Grillprofils
  const deleteProfile = (profileId) => {
    const newProfiles = profiles.filter(p => p.id !== profileId);
    setProfiles(newProfiles);
    
    // Setze das aktuelle Grillprofil auf das erste Profil, wenn das gelöschte Profil das aktuelle war
    if (grillProfile.id === profileId && newProfiles.length > 0) {
      setGrillProfile(newProfiles[0]);
    }
  };

  // Funktion zum Aktualisieren der Einstellungen
  const updateSettings = (newSettings) => {
    setSettings(newSettings);
  };

  return (
    <div>
      <header className="header">
        <div className="container">
          <h1 className="header-title">🔥 Grill-Gas-App</h1>
        </div>
      </header>

      <div className="container py-6">
        <nav className="nav">
          <button
            className={`nav-button ${activeView === 'calculator' ? 'active' : ''}`}
            onClick={() => setActiveView('calculator')}
          >
            Berechnen
          </button>
          <button
            className={`nav-button ${activeView === 'profiles' ? 'active' : ''}`}
            onClick={() => setActiveView('profiles')}
          >
            Profile
          </button>
          <button
            className={`nav-button ${activeView === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveView('settings')}
          >
            Einstellungen
          </button>
        </nav>

        <main>
          {activeView === 'calculator' && (
            <CalculatorView
              gasBottle={gasBottle}
              grillProfile={grillProfile}
              parameters={parameters}
              profiles={profiles}
              result={result}
              error={error}
              showAdvancedOptions={showAdvancedOptions}
              onUpdateGasBottle={updateGasBottle}
              onUpdateGrillProfile={updateGrillProfile}
              onUpdateParameters={updateParameters}
              onToggleAdvancedOptions={() => setShowAdvancedOptions(!showAdvancedOptions)}
            />
          )}

          {activeView === 'profiles' && (
            <ProfilesView
              profiles={profiles}
              onAddProfile={addProfile}
              onUpdateProfile={updateProfile}
              onDeleteProfile={deleteProfile}
            />
          )}

          {activeView === 'settings' && (
            <SettingsView
              settings={settings}
              onUpdateSettings={updateSettings}
            />
          )}
        </main>

        <footer className="footer">
          © 2025 Grill-Gas-App
        </footer>
      </div>
    </div>
  );
}

export default App;

