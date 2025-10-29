import React, { useState } from 'react';
import { WizardLayout } from '../components/layout/WizardLayout';
import { useQualificationStore } from '../store/qualificationStore';
import type { TypeProbleme } from '../types/qualification';
import {
  AlertTriangle,
  Zap,
  Box,
  Gauge,
  Volume2,
  HelpCircle,
} from 'lucide-react';

interface ProblemTypeOption {
  value: TypeProbleme;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const PROBLEM_TYPES: ProblemTypeOption[] = [
  {
    value: 'defaut_qualite_pot',
    label: 'Défaut qualité pot',
    icon: Box,
  },
  {
    value: 'bourrage_machine',
    label: 'Bourrage machine',
    icon: AlertTriangle,
  },
  {
    value: 'alarme_affichee',
    label: 'Alarme affichée',
    icon: Zap,
  },
  {
    value: 'probleme_cadence',
    label: 'Problème cadence/vitesse',
    icon: Gauge,
  },
  {
    value: 'bruit_anormal',
    label: 'Bruit anormal',
    icon: Volume2,
  },
  {
    value: 'autre',
    label: 'Autre',
    icon: HelpCircle,
  },
];

export const Step2ProblemType: React.FC = () => {
  const { data, updateData, nextStep, previousStep } = useQualificationStore();
  const [selectedType, setSelectedType] = useState<TypeProbleme | null>(
    data.type_probleme
  );
  const [codeAlarme, setCodeAlarme] = useState(data.code_alarme || '');
  const [precisionAutre, setPrecisionAutre] = useState(
    data.precision_autre || ''
  );

  const handleTypeSelect = (type: TypeProbleme) => {
    setSelectedType(type);
    updateData({
      type_probleme: type,
      // Réinitialiser les champs conditionnels si on change de type
      code_alarme: type === 'alarme_affichee' ? codeAlarme : undefined,
      precision_autre: type === 'autre' ? precisionAutre : undefined,
    });
  };

  const handleNext = () => {
    if (selectedType) {
      // Valider les champs conditionnels
      if (selectedType === 'alarme_affichee' && !codeAlarme.trim()) {
        alert('Veuillez saisir le code alarme');
        return;
      }
      if (selectedType === 'autre' && !precisionAutre.trim()) {
        alert('Veuillez préciser le type de problème');
        return;
      }

      updateData({
        type_probleme: selectedType,
        code_alarme: selectedType === 'alarme_affichee' ? codeAlarme : undefined,
        precision_autre: selectedType === 'autre' ? precisionAutre : undefined,
      });
      nextStep();
    }
  };

  const canContinue = () => {
    if (!selectedType) return false;
    if (selectedType === 'alarme_affichee' && !codeAlarme.trim())
      return false;
    if (selectedType === 'autre' && !precisionAutre.trim()) return false;
    return true;
  };

  return (
    <WizardLayout
      onNext={handleNext}
      onPrevious={previousStep}
      canGoNext={canContinue()}
    >
      <div className="space-y-6">
        {/* En-tête */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Type de problème principal
          </h2>
          <p className="text-gray-600">
            Sélectionnez la catégorie qui correspond le mieux au problème
            observé
          </p>
        </div>

        {/* Grille d'options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROBLEM_TYPES.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedType === option.value;

            return (
              <button
                key={option.value}
                onClick={() => handleTypeSelect(option.value)}
                className={`card-clickable p-6 transition-all ${
                  isSelected
                    ? 'border-industrial-blue border-2 ring-4 ring-blue-200'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      isSelected ? 'bg-industrial-blue' : 'bg-gray-100'
                    }`}
                  >
                    <Icon
                      size={28}
                      className={isSelected ? 'text-white' : 'text-gray-600'}
                    />
                  </div>
                  <span
                    className={`font-semibold text-lg ${
                      isSelected ? 'text-industrial-blue' : 'text-gray-900'
                    }`}
                  >
                    {option.label}
                  </span>
                  {isSelected && (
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
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Champ conditionnel : Code alarme */}
        {selectedType === 'alarme_affichee' && (
          <div className="card bg-blue-50 border-2 border-industrial-blue">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Code alarme affiché <span className="text-industrial-red">*</span>
            </label>
            <input
              type="text"
              value={codeAlarme}
              onChange={(e) => {
                setCodeAlarme(e.target.value.toUpperCase());
                updateData({ code_alarme: e.target.value.toUpperCase() });
              }}
              placeholder="Ex: E042, A156, F023"
              className="input-text"
              autoFocus
            />
            <p className="text-xs text-gray-600 mt-1">
              Notez le code exact affiché sur l'écran de la machine
            </p>
          </div>
        )}

        {/* Champ conditionnel : Précision autre */}
        {selectedType === 'autre' && (
          <div className="card bg-blue-50 border-2 border-industrial-blue">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Précisez le type de problème{' '}
              <span className="text-industrial-red">*</span>
            </label>
            <input
              type="text"
              value={precisionAutre}
              onChange={(e) => {
                setPrecisionAutre(e.target.value);
                updateData({ precision_autre: e.target.value });
              }}
              placeholder="Décrivez brièvement le problème"
              className="input-text"
              maxLength={100}
              autoFocus
            />
            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-gray-600">
                Décrivez le problème en quelques mots
              </p>
              <p className="text-xs text-gray-500">
                {precisionAutre.length}/100
              </p>
            </div>
          </div>
        )}

        {/* Aide */}
        {!selectedType && (
          <div className="bg-blue-50 border-l-4 border-industrial-blue p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Astuce :</strong> Sélectionnez la catégorie la plus
              proche du problème observé. Vous pourrez ajouter des détails dans
              les étapes suivantes.
            </p>
          </div>
        )}
      </div>
    </WizardLayout>
  );
};
