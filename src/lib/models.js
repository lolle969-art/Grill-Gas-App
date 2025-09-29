// models.js
// Enthält die Datenmodelle für die Grill-Gas-Berechnungs-Website

/**
 * Klasse für eine Gasflasche
 */
class GasBottle {
    /**
     * Erstellt eine neue Gasflasche
     * @param {string} type - Typ der Gasflasche (5kg, 8kg, 11kg, custom)
     * @param {number} currentWeight - Aktuelles Gewicht der Gasflasche in kg
     * @param {number} tareWeight - Taragewicht der Gasflasche in kg (optional, wird aus dem Typ abgeleitet, wenn nicht angegeben)
     */
    constructor(type, currentWeight, tareWeight = null) {
        this.id = crypto.randomUUID();
        this.type = type;
        this.currentWeight = currentWeight;
        this.tareWeight = tareWeight !== null ? tareWeight : this.getDefaultTareWeight(type);
    }

    /**
     * Gibt das Standardtaragewicht für einen Flaschentyp zurück
     * @param {string} type - Typ der Gasflasche
     * @returns {number} - Standardtaragewicht in kg
     */
    getDefaultTareWeight(type) {
        switch (type) {
            case '5kg': return 5.0;
            case '8kg': return 6.0;
            case '11kg': return 7.5;
            case 'custom': return 0.0;
            default: return 0.0;
        }
    }

    /**
     * Gibt die Kapazität einer Gasflasche zurück
     * @param {string} type - Typ der Gasflasche
     * @returns {number} - Kapazität in kg
     */
    getCapacity(type) {
        switch (type) {
            case '5kg': return 5.0;
            case '8kg': return 8.0;
            case '11kg': return 11.0;
            case 'custom': return 0.0;
            default: return 0.0;
        }
    }

    /**
     * Berechnet das Restgas in der Flasche
     * @returns {number} - Restgas in kg
     */
    getRemainingGas() {
        return Math.max(0, this.currentWeight - this.tareWeight);
    }
}

/**
 * Klasse für ein Grillprofil
 */
class GrillProfile {
    /**
     * Erstellt ein neues Grillprofil
     * @param {string} name - Name des Grillprofils
     * @param {string} model - Modell des Grills (optional)
     * @param {number} totalBurners - Anzahl der Brenner
     * @param {number} powerPerBurner - Leistung pro Brenner in kW
     * @param {number} efficiency - Effizienzfaktor (1.0 = 100%)
     */
    constructor(name, model, totalBurners, powerPerBurner, efficiency = 1.0) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.model = model || '';
        this.totalBurners = totalBurners;
        this.powerPerBurner = powerPerBurner;
        this.efficiency = efficiency;
    }

    /**
     * Berechnet die Gesamtleistung des Grills
     * @returns {number} - Gesamtleistung in kW
     */
    getTotalPower() {
        return this.totalBurners * this.powerPerBurner;
    }

    /**
     * Gibt eine Liste vordefinierter Grillprofile zurück
     * @returns {GrillProfile[]} - Liste vordefinierter Grillprofile
     */
    static getPredefinedProfiles() {
        return [
            new GrillProfile('Weber Q1000', 'Q1000', 1, 2.8),
            new GrillProfile('Weber Q2000', 'Q2000', 1, 3.7),
            new GrillProfile('Weber Q3000', 'Q3000', 2, 3.18),
            new GrillProfile('Weber Spirit E-210', 'Spirit E-210', 2, 4.4),
            new GrillProfile('Weber Spirit E-310', 'Spirit E-310', 3, 3.53),
            new GrillProfile('Weber Genesis E-310', 'Genesis E-310', 3, 4.23)
        ];
    }
}

/**
 * Klasse für die Berechnungsparameter
 */
class CalculationParameters {
    /**
     * Erstellt neue Berechnungsparameter
     * @param {number} activeBurners - Anzahl der aktiven Brenner
     * @param {number} powerSetting - Leistungseinstellung (0.1 bis 1.0)
     * @param {number} outsideTemperature - Außentemperatur in °C (optional)
     * @param {string} windCondition - Windverhältnisse (none, light, moderate, strong) (optional)
     */
    constructor(activeBurners, powerSetting, outsideTemperature = null, windCondition = null) {
        this.activeBurners = activeBurners;
        this.powerSetting = powerSetting;
        this.outsideTemperature = outsideTemperature;
        this.windCondition = windCondition;
    }

    /**
     * Gibt den Windkorrekturfaktor zurück
     * @returns {number} - Windkorrekturfaktor
     */
    getWindCorrectionFactor() {
        switch (this.windCondition) {
            case 'light': return 1.1;
            case 'moderate': return 1.2;
            case 'strong': return 1.4;
            default: return 1.0;
        }
    }

    /**
     * Gibt den lokalisierten Namen der Windverhältnisse zurück
     * @param {string} windCondition - Windverhältnisse
     * @returns {string} - Lokalisierter Name
     */
    static getLocalizedWindName(windCondition) {
        switch (windCondition) {
            case 'none': return 'Kein Wind';
            case 'light': return 'Leichter Wind';
            case 'moderate': return 'Mäßiger Wind';
            case 'strong': return 'Starker Wind';
            default: return '';
        }
    }
}

/**
 * Klasse für das Berechnungsergebnis
 */
class CalculationResult {
    /**
     * Erstellt ein neues Berechnungsergebnis
     * @param {number} remainingTime - Verbleibende Zeit in Sekunden
     * @param {number} consumptionRate - Verbrauchsrate in g/h
     * @param {number} remainingGas - Restgas in kg
     * @param {number} percentageRemaining - Prozentualer Anteil des Restgases (0.0 bis 1.0)
     */
    constructor(remainingTime, consumptionRate, remainingGas, percentageRemaining) {
        this.remainingTime = remainingTime;
        this.consumptionRate = consumptionRate;
        this.remainingGas = remainingGas;
        this.percentageRemaining = percentageRemaining;
    }

    /**
     * Formatiert die verbleibende Zeit als String
     * @returns {string} - Formatierte Zeit (z.B. "4h 30min")
     */
    getFormattedTime() {
        const hours = Math.floor(this.remainingTime / 3600);
        const minutes = Math.floor((this.remainingTime % 3600) / 60);
        return `${hours}h ${minutes}min`;
    }

    /**
     * Formatiert die Verbrauchsrate als String
     * @returns {string} - Formatierte Verbrauchsrate (z.B. "525 g/h")
     */
    getFormattedConsumptionRate() {
        return `${Math.round(this.consumptionRate)} g/h`;
    }

    /**
     * Formatiert das Restgas als String
     * @returns {string} - Formatiertes Restgas (z.B. "5.0 kg")
     */
    getFormattedRemainingGas() {
        return `${this.remainingGas.toFixed(1)} kg`;
    }

    /**
     * Formatiert den prozentualen Anteil als String
     * @returns {string} - Formatierter prozentualer Anteil (z.B. "68%")
     */
    getFormattedPercentage() {
        return `${Math.round(this.percentageRemaining * 100)}%`;
    }
}

// Exportiere die Klassen
export { GasBottle, GrillProfile, CalculationParameters, CalculationResult };

