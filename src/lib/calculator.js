// calculator.js
// Enthält die Berechnungslogik für die Grill-Gas-Berechnungs-Website

import { CalculationResult } from './models.js';

/**
 * Klasse für die Berechnung der Grillzeit
 */
class GrillTimeCalculator {
    /**
     * Standardwert für den Gasverbrauch pro kWh in g
     */
    static DEFAULT_GAS_CONSUMPTION_PER_KWH = 75.0;

    /**
     * Berechnet die verbleibende Grillzeit
     */
    static calculateRemainingTime(gasBottle, grillProfile, parameters, gasConsumptionPerKWh = null) {
        const consumptionPerKWh = gasConsumptionPerKWh || this.DEFAULT_GAS_CONSUMPTION_PER_KWH;
        const remainingGasKg = gasBottle.getRemainingGas();
        const remainingGasG = remainingGasKg * 1000;

        const baseConsumptionPerHour = (
            parameters.activeBurners *
            grillProfile.powerPerBurner *
            consumptionPerKWh *
            parameters.powerSetting
        );

        let temperatureCorrection = 1.0;
        if (parameters.outsideTemperature !== null) {
            if (parameters.outsideTemperature >= 20) {
                temperatureCorrection = 1.0;
            } else if (parameters.outsideTemperature <= 0) {
                temperatureCorrection = 1.3;
            } else {
                temperatureCorrection = 1.0 + 0.3 * (20 - parameters.outsideTemperature) / 20;
            }
        }

        const windCorrection = parameters.getWindCorrectionFactor();

        const correctedConsumptionPerHour = (
            baseConsumptionPerHour *
            temperatureCorrection *
            windCorrection /
            grillProfile.efficiency
        );

        const remainingHours = correctedConsumptionPerHour > 0
            ? remainingGasG / correctedConsumptionPerHour
            : 0;

        const bottleCapacity = gasBottle.getCapacity(gasBottle.type);
        const percentageRemaining = bottleCapacity > 0
            ? remainingGasKg / bottleCapacity
            : 0;

        return new CalculationResult(
            remainingHours * 3600,
            correctedConsumptionPerHour,
            remainingGasKg,
            percentageRemaining
        );
    }
}

export { GrillTimeCalculator };
