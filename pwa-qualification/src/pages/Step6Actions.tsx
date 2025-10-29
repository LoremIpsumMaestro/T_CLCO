import React, { useState } from 'react';
import { WizardLayout } from '../components/layout/WizardLayout';
import { useQualificationStore } from '../store/qualificationStore';
import type { ResultatActions } from '../types/qualification';

export const Step6Actions: React.FC = () => {
  const { data, updateData, nextStep, previousStep } = useQualificationStore();

  const [actions, setActions] = useState(data.actions);
  const [autrePrecision, setAutrePrecision] = useState(
    data.actions.autre_precision || ''
  );

  const handleActionChange = (action: keyof typeof actions, checked: boolean) => {
    const newActions = { ...actions, [action]: checked };

    // Si "aucune" est cochée, décocher tout le reste
    if (action === 'aucune' && checked) {
      newActions.redemarrage = false;
      newActions.verification_ajustement = false;
      newActions.nettoyage_degagement = false;
      newActions.autre = false;
      setAutrePrecision('');
    }
    // Si une autre action est cochée, décocher "aucune"
    else if (action !== 'aucune' && checked) {
      newActions.aucune = false;
    }

    setActions(newActions);
  };

  const handleResultatChange = (resultat: ResultatActions) => {
    setActions({ ...actions, resultat });
  };

  const handleNext = () => {
    updateData({
      actions: {
        ...actions,
        autre_precision: actions.autre ? autrePrecision : undefined,
      },
    });
    nextStep();
  };

  const hasAnyAction =
    actions.aucune ||
    actions.redemarrage ||
    actions.verification_ajustement ||
    actions.nettoyage_degagement ||
    actions.autre;

  const canContinue = hasAnyAction && (actions.aucune || actions.resultat !== null);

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
            Actions tentées
          </h2>
          <p className="text-gray-600">
            Cochez les actions que vous avez essayées avant d'appeler la
            maintenance
          </p>
        </div>

        {/* Liste d'actions */}
        <div className="card space-y-3">
          {/* Aucune action */}
          <label className="flex items-start gap-3 p-3 rounded-lg border-2 border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={actions.aucune}
              onChange={(e) => handleActionChange('aucune', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-gray-300 text-industrial-blue focus:ring-industrial-blue"
            />
            <div>
              <span className="font-semibold text-gray-900">Aucune action</span>
              <p className="text-sm text-gray-600 mt-1">
                Je n'ai tenté aucune action de dépannage
              </p>
            </div>
          </label>

          {/* Redémarrage machine */}
          <label className="flex items-start gap-3 p-3 rounded-lg border-2 border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={actions.redemarrage}
              onChange={(e) =>
                handleActionChange('redemarrage', e.target.checked)
              }
              className="mt-1 w-5 h-5 rounded border-gray-300 text-industrial-blue"
            />
            <div>
              <span className="font-semibold text-gray-900">
                Redémarrage machine
              </span>
              <p className="text-sm text-gray-600 mt-1">
                Arrêt et redémarrage complet de la machine
              </p>
            </div>
          </label>

          {/* Vérification/ajustement paramètres */}
          <label className="flex items-start gap-3 p-3 rounded-lg border-2 border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={actions.verification_ajustement}
              onChange={(e) =>
                handleActionChange('verification_ajustement', e.target.checked)
              }
              className="mt-1 w-5 h-5 rounded border-gray-300 text-industrial-blue"
            />
            <div>
              <span className="font-semibold text-gray-900">
                Vérification/ajustement paramètres
              </span>
              <p className="text-sm text-gray-600 mt-1">
                Contrôle et ajustement des paramètres machine
              </p>
            </div>
          </label>

          {/* Nettoyage/dégagement zone */}
          <label className="flex items-start gap-3 p-3 rounded-lg border-2 border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={actions.nettoyage_degagement}
              onChange={(e) =>
                handleActionChange('nettoyage_degagement', e.target.checked)
              }
              className="mt-1 w-5 h-5 rounded border-gray-300 text-industrial-blue"
            />
            <div>
              <span className="font-semibold text-gray-900">
                Nettoyage/dégagement zone
              </span>
              <p className="text-sm text-gray-600 mt-1">
                Nettoyage ou dégagement d'une zone problématique
              </p>
            </div>
          </label>

          {/* Autre */}
          <label className="flex items-start gap-3 p-3 rounded-lg border-2 border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={actions.autre}
              onChange={(e) => handleActionChange('autre', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-gray-300 text-industrial-blue"
            />
            <div className="flex-1">
              <span className="font-semibold text-gray-900">Autre</span>
              <p className="text-sm text-gray-600 mt-1">
                Autre action non listée ci-dessus
              </p>
            </div>
          </label>

          {/* Champ conditionnel pour "Autre" */}
          {actions.autre && (
            <div className="ml-8 mt-2">
              <input
                type="text"
                value={autrePrecision}
                onChange={(e) => setAutrePrecision(e.target.value)}
                placeholder="Précisez l'action réalisée"
                className="input-text"
                maxLength={100}
              />
              <p className="text-xs text-gray-600 mt-1">
                {autrePrecision.length}/100
              </p>
            </div>
          )}
        </div>

        {/* Résultat des actions (si des actions ont été tentées) */}
        {!actions.aucune && hasAnyAction && (
          <div className="card bg-blue-50 border-2 border-industrial-blue">
            <h3 className="font-semibold text-gray-900 mb-3">
              Résultat des actions tentées{' '}
              <span className="text-industrial-red">*</span>
            </h3>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleResultatChange('resolu_temporairement')}
                className={`w-full p-3 border-2 rounded-lg font-medium text-left transition-all ${
                  actions.resultat === 'resolu_temporairement'
                    ? 'border-industrial-green bg-green-50 text-industrial-green'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                }`}
              >
                Problème résolu temporairement
              </button>
              <button
                type="button"
                onClick={() => handleResultatChange('persiste')}
                className={`w-full p-3 border-2 rounded-lg font-medium text-left transition-all ${
                  actions.resultat === 'persiste'
                    ? 'border-industrial-red bg-red-50 text-industrial-red'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                }`}
              >
                Problème persiste
              </button>
              <button
                type="button"
                onClick={() => handleResultatChange('non_applicable')}
                className={`w-full p-3 border-2 rounded-lg font-medium text-left transition-all ${
                  actions.resultat === 'non_applicable'
                    ? 'border-gray-400 bg-gray-50 text-gray-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                }`}
              >
                Non applicable
              </button>
            </div>
          </div>
        )}

        {/* Aide */}
        {!hasAnyAction && (
          <div className="bg-blue-50 border-l-4 border-industrial-blue p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Astuce :</strong> Indiquez toutes les actions que vous avez
              tentées, même si elles n'ont pas fonctionné. Cela aidera la
              maintenance à éviter de répéter ces actions.
            </p>
          </div>
        )}
      </div>
    </WizardLayout>
  );
};
