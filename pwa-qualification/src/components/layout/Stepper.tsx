import React from 'react';
import { Check } from 'lucide-react';

interface StepperProps {
  currentStep: number;
  totalSteps: number;
}

const STEP_LABELS = [
  'Accueil',
  'État',
  'Problème',
  'Zone',
  'Observation',
  'Paramètres',
  'Actions',
  'Complément',
  'Synthèse',
];

export const Stepper: React.FC<StepperProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="w-full bg-white border-b border-gray-200 px-4 py-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress bar pour mobile */}
        <div className="md:hidden mb-2">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
            <span>Étape {currentStep + 1}/{totalSteps}</span>
            <span className="font-semibold">{STEP_LABELS[currentStep]}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-industrial-blue h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Stepper horizontal pour desktop */}
        <div className="hidden md:flex items-center justify-between">
          {STEP_LABELS.map((label, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    index < currentStep
                      ? 'bg-industrial-green text-white'
                      : index === currentStep
                      ? 'bg-industrial-blue text-white ring-4 ring-blue-200'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {index < currentStep ? (
                    <Check size={20} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-medium ${
                    index === currentStep
                      ? 'text-industrial-blue'
                      : index < currentStep
                      ? 'text-industrial-green'
                      : 'text-gray-400'
                  }`}
                >
                  {label}
                </span>
              </div>
              {index < STEP_LABELS.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 transition-all ${
                    index < currentStep ? 'bg-industrial-green' : 'bg-gray-200'
                  }`}
                  style={{ maxWidth: '60px' }}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
