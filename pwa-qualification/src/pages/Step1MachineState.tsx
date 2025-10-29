import React, { useState } from 'react';
import { WizardLayout } from '../components/layout/WizardLayout';
import { useQualificationStore } from '../store/qualificationStore';
import type { EtatMachine } from '../types/qualification';
import { UrgenceBadge } from '../components/common/UrgenceBadge';
import { AlertCircle, TrendingDown, XCircle } from 'lucide-react';

interface MachineStateOption {
  value: EtatMachine;
  label: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
}

const MACHINE_STATES: MachineStateOption[] = [
  {
    value: 'arretee',
    label: 'MACHINE ARRÊTÉE',
    description: 'Panne franche - Production totalement arrêtée',
    icon: XCircle,
    color: 'border-industrial-red bg-red-50 hover:bg-red-100',
  },
  {
    value: 'non_conforme',
    label: 'PRODUITS NON-CONFORMES',
    description: 'Machine en marche mais production défectueuse',
    icon: AlertCircle,
    color: 'border-industrial-orange bg-orange-50 hover:bg-orange-100',
  },
  {
    value: 'ralentie',
    label: 'MACHINE RALENTIE',
    description: 'Cadence réduite ou fonctionnement dégradé',
    icon: TrendingDown,
    color: 'border-industrial-yellow bg-yellow-50 hover:bg-yellow-100',
  },
];

export const Step1MachineState: React.FC = () => {
  const { data, updateData, nextStep, previousStep } = useQualificationStore();
  const [selectedState, setSelectedState] = useState<EtatMachine | null>(
    data.etat_machine
  );

  const handleStateSelect = (state: EtatMachine) => {
    setSelectedState(state);
    const urgence = state === 'arretee' ? 'HAUTE' : 'MOYENNE';
    updateData({
      etat_machine: state,
      niveau_urgence: urgence,
    });
  };

  const handleNext = () => {
    if (selectedState) {
      nextStep();
    }
  };

  const canContinue = selectedState !== null;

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
            État de la machine
          </h2>
          <p className="text-gray-600">
            Sélectionnez l'état actuel de la ligne de production
          </p>
        </div>

        {/* Options d'état */}
        <div className="space-y-4">
          {MACHINE_STATES.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedState === option.value;

            return (
              <button
                key={option.value}
                onClick={() => handleStateSelect(option.value)}
                className={`w-full border-4 rounded-lg p-6 transition-all text-left ${
                  isSelected
                    ? 'border-industrial-blue shadow-lg scale-105'
                    : option.color
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center ${
                      option.value === 'arretee'
                        ? 'bg-industrial-red'
                        : option.value === 'non_conforme'
                        ? 'bg-industrial-orange'
                        : 'bg-industrial-yellow'
                    }`}
                  >
                    <Icon size={32} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {option.label}
                    </h3>
                    <p className="text-gray-600">{option.description}</p>
                  </div>
                  {isSelected && (
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 rounded-full bg-industrial-blue flex items-center justify-center">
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

        {/* Badge d'urgence (affiché après sélection) */}
        {selectedState && data.niveau_urgence && (
          <div className="card bg-gray-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Niveau d'urgence auto-calculé :
                </p>
                <UrgenceBadge level={data.niveau_urgence} size="large" />
              </div>
              <div className="text-sm text-gray-600 text-right max-w-xs">
                {data.niveau_urgence === 'HAUTE' ? (
                  <p>
                    <strong>Urgence HAUTE</strong> - Machine arrêtée, intervention
                    prioritaire
                  </p>
                ) : (
                  <p>
                    <strong>Urgence MOYENNE</strong> - Machine fonctionnelle mais
                    problème à résoudre
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Aide */}
        {!selectedState && (
          <div className="bg-blue-50 border-l-4 border-industrial-blue p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Astuce :</strong> Choisissez l'option qui correspond le
              mieux à la situation actuelle. Le niveau d'urgence sera calculé
              automatiquement.
            </p>
          </div>
        )}
      </div>
    </WizardLayout>
  );
};
