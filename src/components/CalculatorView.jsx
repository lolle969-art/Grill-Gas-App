import { useState } from 'react';
import { CalculationParameters } from '../lib/models.js';

const CalculatorView = ({
  gasBottle,
  grillProfile,
  parameters,
  profiles,
  result,
  error,
  showAdvancedOptions,
  onUpdateGasBottle,
  onUpdateGrillProfile,
  onUpdateParameters,
  onToggleAdvancedOptions
}) => {
  // State für die Eingabefelder
  const [bottleType, setBottleType] = useState(gasBottle.type);
  const [currentWeight, setCurrentWeight] = useState(gasBottle.currentWeight);
  const [tareWeight, setTareWeight] = useState(gasBottle.tareWeight);
  const [selectedProfileId, setSelectedProfileId] = useState(grillProfile.id);
  const [activeBurners, setActiveBurners] = useState(parameters.activeBurners);
  const [powerSetting, setPowerSetting] = useState(parameters.powerSetting * 100);
  const [outsideTemperature, setOutsideTemperature] = useState(parameters.outsideTemperature || '');
  const [windCondition, setWindCondition] = useState(parameters.windCondition || 'none');

  // Handler für die Änderung des Flaschentyps
  const handleBottleTypeChange = (type) => {
    setBottleType(type);
    const newTareWeight = gasBottle.getDefaultTareWeight(type);
    setTareWeight(newTareWeight);
    onUpdateGasBottle(type, currentWeight, newTareWeight);
  };

  // Handler für die Änderung des aktuellen Gewichts
  const handleCurrentWeightChange = (e) => {
    const value = parseFloat(e.target.value) || 0;
    setCurrentWeight(value);
    onUpdateGasBottle(bottleType, value, tareWeight);
  };

  // Handler für die Änderung des Taragewichts
  const handleTareWeightChange = (e) => {
    const value = parseFloat(e.target.value) || 0;
    setTareWeight(value);
    onUpdateGasBottle(bottleType, currentWeight, value);
  };

  // Handler für die Änderung des Grillprofils
  const handleProfileChange = (e) => {
    const profileId = e.target.value;
    setSelectedProfileId(profileId);
    onUpdateGrillProfile(profileId);
  };

  // Handler für die Änderung der aktiven Brenner
  const handleActiveBurnersChange = (burners) => {
    setActiveBurners(burners);
    onUpdateParameters(
      burners,
      powerSetting / 100,
      outsideTemperature ? parseFloat(outsideTemperature) : null,
      windCondition
    );
  };

  // Handler für die Änderung der Leistungseinstellung
  const handlePowerSettingChange = (e) => {
    const value = parseInt(e.target.value);
    setPowerSetting(value);
    onUpdateParameters(
      activeBurners,
      value / 100,
      outsideTemperature ? parseFloat(outsideTemperature) : null,
      windCondition
    );
  };

  // Handler für die Änderung der Außentemperatur
  const handleOutsideTemperatureChange = (e) => {
    const value = e.target.value;
    setOutsideTemperature(value);
    onUpdateParameters(
      activeBurners,
      powerSetting / 100,
      value ? parseFloat(value) : null,
      windCondition
    );
  };

  // Handler für die Änderung der Windverhältnisse
  const handleWindConditionChange = (condition) => {
    setWindCondition(condition);
    onUpdateParameters(
      activeBurners,
      powerSetting / 100,
      outsideTemperature ? parseFloat(outsideTemperature) : null,
      condition
    );
  };

  return (
    <div>
      <h2 className="text-center text-2xl font-bold mb-8">Grillzeit berechnen</h2>

      {/* Gasflasche */}
      <div className="card">
        <h3 className="card-title">GASFLASCHE</h3>
        
        <div className="form-group">
          <label className="label">Typ:</label>
          <div className="button-group">
            <button
              className={`button button-outline ${bottleType === '5kg' ? 'active' : ''}`}
              onClick={() => handleBottleTypeChange('5kg')}
            >
              5kg
            </button>
            <button
              className={`button button-outline ${bottleType === '8kg' ? 'active' : ''}`}
              onClick={() => handleBottleTypeChange('8kg')}
            >
              8kg
            </button>
            <button
              className={`button button-outline ${bottleType === '11kg' ? 'active' : ''}`}
              onClick={() => handleBottleTypeChange('11kg')}
            >
              11kg
            </button>
            <button
              className={`button button-outline ${bottleType === 'andere' ? 'active' : ''}`}
              onClick={() => handleBottleTypeChange('andere')}
            >
              Andere
            </button>
          </div>
        </div>

        <div className="form-group">
          <label className="label">Aktuelles Gewicht (kg):</label>
          <input
            type="number"
            className="input"
            value={currentWeight}
            onChange={handleCurrentWeightChange}
            step="0.1"
            min="0"
          />
        </div>

        <div className="form-group">
          <label className="label">Taragewicht (kg):</label>
          <input
            type="number"
            className="input"
            value={tareWeight}
            onChange={handleTareWeightChange}
            step="0.1"
            min="0"
          />
        </div>

        <div className="form-group">
          <label className="label">Restgas:</label>
          <div className="text-xl font-bold text-secondary">
            {gasBottle.getRemainingGas().toFixed(1)} kg
          </div>
        </div>
      </div>

      {/* Grill */}
      <div className="card">
        <h3 className="card-title">GRILL</h3>
        
        <div className="form-group">
          <label className="label">Profil:</label>
          <select
            className="input"
            value={selectedProfileId}
            onChange={handleProfileChange}
          >
            {profiles.map(profile => (
              <option key={profile.id} value={profile.id}>
                {profile.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="label">Brenner gesamt:</label>
          <div className="text-lg font-semibold">{grillProfile.totalBurners}</div>
        </div>

        <div className="form-group">
          <label className="label">Leistung pro Brenner:</label>
          <div className="text-lg font-semibold">{grillProfile.powerPerBurner} kW</div>
        </div>

        <div className="form-group">
          <label className="label">Aktive Brenner:</label>
          <div className="button-group">
            {Array.from({ length: grillProfile.totalBurners }, (_, i) => i + 1).map(num => (
              <button
                key={num}
                className={`button button-outline ${activeBurners === num ? 'active' : ''}`}
                onClick={() => handleActiveBurnersChange(num)}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        <div className="slider-container">
          <label className="label">Leistungseinstellung:</label>
          <div className="slider-labels">
            <span>Niedrig</span>
            <span>Hoch</span>
          </div>
          <input
            type="range"
            className="slider"
            min="10"
            max="100"
            value={powerSetting}
            onChange={handlePowerSettingChange}
          />
          <div className="text-center text-lg font-semibold mt-2">
            {powerSetting}%
          </div>
        </div>
      </div>

      {/* Erweiterte Optionen */}
      <div className="advanced-options">
        <button onClick={onToggleAdvancedOptions}>
          {showAdvancedOptions ? '- Erweiterte Optionen' : '+ Erweiterte Optionen'}
        </button>
      </div>

      {showAdvancedOptions && (
        <div className="card">
          <h3 className="card-title">ERWEITERTE OPTIONEN</h3>
          
          <div className="advanced-options-content">
            <div className="advanced-options-grid">
              <div className="advanced-option-group">
                <label className="label">Außentemperatur (°C):</label>
                <input
                  type="number"
                  className="input"
                  value={outsideTemperature}
                  onChange={handleOutsideTemperatureChange}
                  placeholder="z.B. 20"
                />
              </div>

              <div className="advanced-option-group">
                <label className="label">Windverhältnisse:</label>
                <div className="wind-conditions-container">
                  <div className="wind-conditions">
                    <button
                      className={`wind-button ${windCondition === 'none' ? 'active' : ''}`}
                      onClick={() => handleWindConditionChange('none')}
                    >
                      Kein Wind
                    </button>
                    <button
                      className={`wind-button ${windCondition === 'light' ? 'active' : ''}`}
                      onClick={() => handleWindConditionChange('light')}
                    >
                      Leicht
                    </button>
                    <button
                      className={`wind-button ${windCondition === 'moderate' ? 'active' : ''}`}
                      onClick={() => handleWindConditionChange('moderate')}
                    >
                      Mäßig
                    </button>
                    <button
                      className={`wind-button ${windCondition === 'strong' ? 'active' : ''}`}
                      onClick={() => handleWindConditionChange('strong')}
                    >
                      Stark
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ergebnis */}
      {result && (
        <div className="card">
          <div className="result">
            <h3 className="result-title">Verbleibende Grillzeit:</h3>
            <div className="result-time">{result.getFormattedTime()}</div>
            
            <div className="progress-container">
              <div 
                className="progress-bar" 
                style={{ width: `${Math.min(100, result.percentageRemaining * 100)}%` }}
              ></div>
            </div>
            
            <div className="result-percentage">
              {result.getFormattedPercentage()}
            </div>
            
            <div className="result-consumption">
              Gasverbrauch: {result.getFormattedConsumptionRate()}
            </div>
          </div>
        </div>
      )}

      {/* Fehlermeldung */}
      {error && (
        <div className="card bg-destructive/10 border-destructive">
          <div className="text-destructive font-semibold text-center">
            {error}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalculatorView;

