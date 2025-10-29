import React, { useState } from 'react';
import { WizardLayout } from '../components/layout/WizardLayout';
import { useQualificationStore } from '../store/qualificationStore';
import type { ZoneMachine } from '../types/qualification';

interface ZoneOption {
  value: ZoneMachine;
  label: string;
  description: string;
  position: string;
}

const ZONES: ZoneOption[] = [
  {
    value: 'alimentation_pots',
    label: 'Alimentation pots',
    description: 'Arrivée et distribution des pots vides',
    position: 'ZONE 1',
  },
  {
    value: 'remplissage',
    label: 'Remplissage',
    description: 'Dosage et remplissage du yaourt',
    position: 'ZONE 2',
  },
  {
    value: 'operculage',
    label: 'Operculage',
    description: 'Pose et soudure des opercules',
    position: 'ZONE 3',
  },
  {
    value: 'sortie_evacuation',
    label: 'Sortie / Évacuation',
    description: 'Sortie et conditionnement des pots',
    position: 'ZONE 4',
  },
  {
    value: 'inconnu_multiple',
    label: 'Inconnu / Multiple',
    description: 'Zone non identifiée ou plusieurs zones',
    position: 'AUTRE',
  },
];

export const Step3MachineZone: React.FC = () => {
  const { data, updateData, nextStep, previousStep } = useQualificationStore();
  const [selectedZone, setSelectedZone] = useState<ZoneMachine | null>(
    data.zone_machine
  );

  const handleZoneSelect = (zone: ZoneMachine) => {
    setSelectedZone(zone);
    updateData({ zone_machine: zone });
  };

  const handleNext = () => {
    if (selectedZone) {
      nextStep();
    }
  };

  const canContinue = selectedZone !== null;

  return (
    <WizardLayout
      onNext={handleNext}
      onPrevious={previousStep}
      canGoNext={canContinue}
    >
      <div className="space-y-6">
        {/* En-tête */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Zone machine concernée
          </h2>
          <p className="text-gray-600">
            Identifiez la zone de la ligne où se situe le problème
          </p>
        </div>

        {/* Schéma simplifié de la machine */}
        <div className="card bg-gradient-to-r from-gray-50 to-gray-100">
          <h3 className="text-center font-semibold text-gray-700 mb-4">
            Ligne Arcil YBM - Vue d'ensemble
          </h3>
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
            {ZONES.filter((z) => z.value !== 'inconnu_multiple').map(
              (zone, index) => (
                <React.Fragment key={zone.value}>
                  <div
                    className={`flex-shrink-0 w-32 h-24 rounded-lg border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                      selectedZone === zone.value
                        ? 'bg-industrial-blue border-industrial-blue text-white'
                        : 'bg-white border-gray-300 text-gray-700 hover:border-industrial-blue'
                    }`}
                    onClick={() => handleZoneSelect(zone.value)}
                  >
                    <span className="text-xs font-bold mb-1">
                      {zone.position}
                    </span>
                    <span className="text-xs text-center px-2 leading-tight">
                      {zone.label}
                    </span>
                  </div>
                  {index < 3 && (
                    <div className="flex-shrink-0 text-gray-400">→</div>
                  )}
                </React.Fragment>
              )
            )}
          </div>
        </div>

        {/* Options sous forme de boutons radio */}
        <div className="space-y-3">
          {ZONES.map((zone) => {
            const isSelected = selectedZone === zone.value;

            return (
              <button
                key={zone.value}
                onClick={() => handleZoneSelect(zone.value)}
                className={`w-full border-2 rounded-lg p-4 transition-all text-left ${
                  isSelected
                    ? 'border-industrial-blue bg-blue-50 shadow-md'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm ${
                      isSelected
                        ? 'bg-industrial-blue text-white'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {zone.position}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {zone.label}
                    </h3>
                    <p className="text-sm text-gray-600">{zone.description}</p>
                  </div>
                  {isSelected && (
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 rounded-full bg-industrial-green flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M5 13l4 4L19 7"></path>
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Information contextuelle */}
        {selectedZone && selectedZone !== 'inconnu_multiple' && (
          <div className="card bg-green-50 border-2 border-industrial-green">
            <p className="text-sm text-gray-700">
              <strong>Zone sélectionnée :</strong> {ZONES.find((z) => z.value === selectedZone)?.label}
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Cette information aidera la maintenance à préparer l'intervention
              avec les bons outils et pièces.
            </p>
          </div>
        )}

        {/* Aide */}
        {!selectedZone && (
          <div className="bg-blue-50 border-l-4 border-industrial-blue p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Astuce :</strong> Si vous n'êtes pas sûr de la zone exacte,
              sélectionnez "Inconnu / Multiple". La maintenance fera le diagnostic
              sur place.
            </p>
          </div>
        )}
      </div>
    </WizardLayout>
  );
};
