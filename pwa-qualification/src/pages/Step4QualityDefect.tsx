import React, { useState, useEffect } from 'react';
import { WizardLayout } from '../components/layout/WizardLayout';
import { useQualificationStore } from '../store/qualificationStore';
import type { PositionDefaut } from '../types/qualification';

const POSITIONS: { value: PositionDefaut; label: string }[] = [
  { value: 'cote_gauche', label: 'Côté gauche' },
  { value: 'cote_droit', label: 'Côté droit' },
  { value: 'avant', label: 'Avant' },
  { value: 'arriere', label: 'Arrière' },
  { value: 'dessus_opercule', label: 'Dessus / Opercule' },
  { value: 'partout_aleatoire', label: 'Partout / Aléatoire' },
];

export const Step4QualityDefect: React.FC = () => {
  const { data, updateData, nextStep, previousStep } = useQualificationStore();

  // Si le type de problème n'est pas "défaut qualité", on skip cette étape
  useEffect(() => {
    if (data.type_probleme !== 'defaut_qualite_pot') {
      nextStep();
    }
  }, [data.type_probleme]);

  const [selectedPositions, setSelectedPositions] = useState<PositionDefaut[]>(
    data.observation_defaut?.positions || []
  );
  const [description, setDescription] = useState(
    data.observation_defaut?.description || ''
  );

  const handlePositionToggle = (position: PositionDefaut) => {
    const newPositions = selectedPositions.includes(position)
      ? selectedPositions.filter((p) => p !== position)
      : [...selectedPositions, position];
    setSelectedPositions(newPositions);
  };

  const handleNext = () => {
    if (selectedPositions.length > 0 && description.trim()) {
      updateData({
        observation_defaut: {
          positions: selectedPositions,
          description: description.trim(),
        },
      });
      nextStep();
    }
  };

  const canContinue =
    selectedPositions.length > 0 && description.trim().length > 0;

  // Ne pas afficher cette étape si ce n'est pas un défaut qualité
  if (data.type_probleme !== 'defaut_qualite_pot') {
    return null;
  }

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
            Observation du défaut qualité
          </h2>
          <p className="text-gray-600">
            Décrivez précisément où se situe le défaut sur le pot
          </p>
        </div>

        {/* Schéma pot interactif */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">
            Position du défaut (sélection multiple)
          </h3>

          {/* Vue schématique du pot */}
          <div className="mb-6 flex justify-center">
            <div className="relative">
              {/* Vue du dessus (cercle) */}
              <div className="mb-4">
                <p className="text-xs text-gray-600 text-center mb-2">
                  Vue du dessus
                </p>
                <svg width="200" height="200" viewBox="0 0 200 200">
                  {/* Pot (cercle) */}
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="#f3f4f6"
                    stroke="#9ca3af"
                    strokeWidth="2"
                  />
                  {/* Opercule */}
                  <circle
                    cx="100"
                    cy="100"
                    r="70"
                    fill={
                      selectedPositions.includes('dessus_opercule')
                        ? '#2563eb'
                        : '#e5e7eb'
                    }
                    stroke="#9ca3af"
                    strokeWidth="1"
                    className="cursor-pointer hover:fill-blue-200 transition-colors"
                    onClick={() => handlePositionToggle('dessus_opercule')}
                  />
                  <text
                    x="100"
                    y="105"
                    textAnchor="middle"
                    className="text-xs fill-gray-600 pointer-events-none"
                  >
                    Opercule
                  </text>

                  {/* Labels positionnels */}
                  <text
                    x="100"
                    y="30"
                    textAnchor="middle"
                    className="text-xs fill-gray-700 font-semibold"
                  >
                    Arrière
                  </text>
                  <text
                    x="100"
                    y="180"
                    textAnchor="middle"
                    className="text-xs fill-gray-700 font-semibold"
                  >
                    Avant
                  </text>
                  <text
                    x="20"
                    y="105"
                    textAnchor="middle"
                    className="text-xs fill-gray-700 font-semibold"
                  >
                    Gauche
                  </text>
                  <text
                    x="180"
                    y="105"
                    textAnchor="middle"
                    className="text-xs fill-gray-700 font-semibold"
                  >
                    Droite
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Checkboxes pour les positions */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {POSITIONS.map((pos) => {
              const isSelected = selectedPositions.includes(pos.value);
              return (
                <button
                  key={pos.value}
                  onClick={() => handlePositionToggle(pos.value)}
                  className={`p-3 border-2 rounded-lg font-medium transition-all ${
                    isSelected
                      ? 'border-industrial-blue bg-blue-50 text-industrial-blue'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        isSelected
                          ? 'bg-industrial-blue border-industrial-blue'
                          : 'bg-white border-gray-300'
                      }`}
                    >
                      {isSelected && (
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M5 13l4 4L19 7"></path>
                        </svg>
                      )}
                    </div>
                    <span className="text-sm">{pos.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Description textuelle */}
        <div className="card">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description visuelle courte{' '}
            <span className="text-industrial-red">*</span>
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Pot écrasé coin supérieur droit, opercule mal soudé..."
            className="input-text"
            maxLength={100}
          />
          <div className="flex justify-between items-center mt-1">
            <p className="text-xs text-gray-600">
              Soyez le plus précis possible
            </p>
            <p
              className={`text-xs ${
                description.length > 80 ? 'text-industrial-orange' : 'text-gray-500'
              }`}
            >
              {description.length}/100
            </p>
          </div>
        </div>

        {/* Aperçu */}
        {selectedPositions.length > 0 && (
          <div className="card bg-blue-50 border-2 border-industrial-blue">
            <h4 className="font-semibold text-gray-900 mb-2">
              Récapitulatif observation :
            </h4>
            <p className="text-sm text-gray-700">
              <strong>Position(s) :</strong>{' '}
              {selectedPositions
                .map((p) => POSITIONS.find((pos) => pos.value === p)?.label)
                .join(', ')}
            </p>
            {description && (
              <p className="text-sm text-gray-700 mt-1">
                <strong>Description :</strong> {description}
              </p>
            )}
          </div>
        )}
      </div>
    </WizardLayout>
  );
};
