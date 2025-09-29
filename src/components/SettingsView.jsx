import { useState } from 'react';
import { GrillTimeCalculator } from '../lib/calculator.js';

const SettingsView = ({ settings, onUpdateSettings }) => {
  const [gasConsumption, setGasConsumption] = useState(settings.gasConsumptionPerKWh);

  const handleGasConsumptionChange = (e) => {
    const value = parseFloat(e.target.value) || GrillTimeCalculator.DEFAULT_GAS_CONSUMPTION_PER_KWH;
    setGasConsumption(value);
    onUpdateSettings({ ...settings, gasConsumptionPerKWh: value });
  };

  const handleResetToDefault = () => {
    const defaultValue = GrillTimeCalculator.DEFAULT_GAS_CONSUMPTION_PER_KWH;
    setGasConsumption(defaultValue);
    onUpdateSettings({ ...settings, gasConsumptionPerKWh: defaultValue });
  };

  return (
    <div>
      <h2 className="text-center text-2xl font-bold mb-8">Einstellungen</h2>

      <div className="card">
        <h3 className="card-title">BERECHNUNGSPARAMETER</h3>
        
        <div className="form-group">
          <label className="label">Gasverbrauch pro kW (g/kWh):</label>
          <input
            type="number"
            className="input"
            value={gasConsumption}
            onChange={handleGasConsumptionChange}
            step="1"
            min="50"
            max="150"
          />
          <p className="text-sm text-muted-foreground mt-2">
            Der Standardwert für den Gasverbrauch pro kW beträgt 75 g/kWh. Dieser Wert kann je nach Gasart und 
            Umgebungsbedingungen variieren.
          </p>
        </div>

        <button
          className="button button-secondary"
          onClick={handleResetToDefault}
        >
          Auf Standardwert zurücksetzen
        </button>
      </div>

      <div className="card">
        <h3 className="card-title">ÜBER DIE APP</h3>
        
        <p className="mb-4">
          Die Grill-Gas-App hilft dir dabei, die verbleibende Grillzeit mit deiner Gasflasche zu berechnen.
        </p>
        
        <p className="mb-4">
          Die App berücksichtigt verschiedene Faktoren wie das Gewicht deiner Gasflasche, die Eigenschaften 
          deines Grills und Umgebungsbedingungen, um eine genaue Schätzung der verbleibenden Grillzeit zu 
          liefern.
        </p>
        
        <p className="font-semibold">Version: 1.0</p>
      </div>
    </div>
  );
};

export default SettingsView;
