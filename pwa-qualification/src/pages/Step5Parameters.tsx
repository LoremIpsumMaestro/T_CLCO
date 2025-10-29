import React, { useState } from 'react';
import { WizardLayout } from '../components/layout/WizardLayout';
import { useQualificationStore } from '../store/qualificationStore';

export const Step5Parameters: React.FC = () => {
  const { data, updateData, nextStep, previousStep } = useQualificationStore();

  const [aucuneVerification, setAucuneVerification] = useState(
    data.parametres.aucune_verification
  );
  const [temperature, setTemperature] = useState(data.parametres.temperature);
  const [pressionAir, setPressionAir] = useState(data.parametres.pression_air);
  const [vitesseLigne, setVitesseLigne] = useState(data.parametres.vitesse_ligne);
  const [niveauTremie, setNiveauTremie] = useState(data.parametres.niveau_tremie);
  const [anomalieDetectee, setAnomalieDetectee] = useState(
    data.parametres.anomalie_detectee || ''
  );

  const hasAnomalie =
    (temperature.verifie && temperature.normal === false) ||
    (pressionAir.verifie && pressionAir.normal === false) ||
    (vitesseLigne.verifie && vitesseLigne.normal === false) ||
    (niveauTremie.verifie && niveauTremie.normal === false);

  const handleNext = () => {
    updateData({
      parametres: {
        temperature,
        pression_air: pressionAir,
        vitesse_ligne: vitesseLigne,
        niveau_tremie: niveauTremie,
        aucune_verification: aucuneVerification,
        anomalie_detectee: hasAnomalie ? anomalieDetectee : undefined,
      },
    });
    nextStep();
  };

  const handleAucuneVerificationChange = (checked: boolean) => {
    setAucuneVerification(checked);
    if (checked) {
      // Réinitialiser tous les paramètres
      setTemperature({ verifie: false });
      setPressionAir({ verifie: false });
      setVitesseLigne({ verifie: false });
      setNiveauTremie({ verifie: false });
      setAnomalieDetectee('');
    }
  };

  return (
    <WizardLayout onNext={handleNext} onPrevious={previousStep} canGoNext={true}>
      <div className="space-y-6">
        {/* En-tête */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Paramètres machine
          </h2>
          <p className="text-gray-600">
            Indiquez les paramètres que vous avez vérifiés et leurs valeurs
          </p>
        </div>

        {/* Checkbox "Aucune vérification" */}
        <div className="card bg-gray-50">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={aucuneVerification}
              onChange={(e) => handleAucuneVerificationChange(e.target.checked)}
              className="w-5 h-5 rounded border-gray-300 text-industrial-blue focus:ring-industrial-blue"
            />
            <span className="font-semibold text-gray-900">
              Aucune vérification effectuée
            </span>
          </label>
          <p className="text-xs text-gray-600 mt-1 ml-8">
            Cochez si vous n'avez pas eu le temps ou la possibilité de vérifier
            les paramètres
          </p>
        </div>

        {/* Tableau des paramètres */}
        {!aucuneVerification && (
          <div className="card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">
                    Paramètre
                  </th>
                  <th className="text-center py-3 px-2 text-sm font-semibold text-gray-700">
                    Vérifié
                  </th>
                  <th className="text-center py-3 px-2 text-sm font-semibold text-gray-700">
                    Valeur
                  </th>
                  <th className="text-center py-3 px-2 text-sm font-semibold text-gray-700">
                    Normal ?
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Température */}
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-2 font-medium text-gray-900">
                    Température (°C)
                  </td>
                  <td className="py-4 px-2 text-center">
                    <input
                      type="checkbox"
                      checked={temperature.verifie}
                      onChange={(e) =>
                        setTemperature({
                          ...temperature,
                          verifie: e.target.checked,
                        })
                      }
                      className="w-5 h-5 rounded border-gray-300 text-industrial-blue"
                    />
                  </td>
                  <td className="py-4 px-2">
                    <input
                      type="number"
                      step="0.1"
                      value={temperature.valeur || ''}
                      onChange={(e) =>
                        setTemperature({
                          ...temperature,
                          valeur: parseFloat(e.target.value) || undefined,
                        })
                      }
                      disabled={!temperature.verifie}
                      className="w-full px-3 py-2 border border-gray-300 rounded text-center disabled:bg-gray-100"
                      placeholder="85"
                    />
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        disabled={!temperature.verifie}
                        onClick={() =>
                          setTemperature({ ...temperature, normal: true })
                        }
                        className={`px-3 py-1 rounded font-medium text-sm transition-colors ${
                          temperature.normal === true
                            ? 'bg-industrial-green text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        OUI
                      </button>
                      <button
                        type="button"
                        disabled={!temperature.verifie}
                        onClick={() =>
                          setTemperature({ ...temperature, normal: false })
                        }
                        className={`px-3 py-1 rounded font-medium text-sm transition-colors ${
                          temperature.normal === false
                            ? 'bg-industrial-red text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        NON
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Pression air */}
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-2 font-medium text-gray-900">
                    Pression air (bars)
                  </td>
                  <td className="py-4 px-2 text-center">
                    <input
                      type="checkbox"
                      checked={pressionAir.verifie}
                      onChange={(e) =>
                        setPressionAir({
                          ...pressionAir,
                          verifie: e.target.checked,
                        })
                      }
                      className="w-5 h-5 rounded border-gray-300 text-industrial-blue"
                    />
                  </td>
                  <td className="py-4 px-2">
                    <input
                      type="number"
                      step="0.1"
                      value={pressionAir.valeur || ''}
                      onChange={(e) =>
                        setPressionAir({
                          ...pressionAir,
                          valeur: parseFloat(e.target.value) || undefined,
                        })
                      }
                      disabled={!pressionAir.verifie}
                      className="w-full px-3 py-2 border border-gray-300 rounded text-center disabled:bg-gray-100"
                      placeholder="6.0"
                    />
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        disabled={!pressionAir.verifie}
                        onClick={() =>
                          setPressionAir({ ...pressionAir, normal: true })
                        }
                        className={`px-3 py-1 rounded font-medium text-sm ${
                          pressionAir.normal === true
                            ? 'bg-industrial-green text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } disabled:opacity-50`}
                      >
                        OUI
                      </button>
                      <button
                        type="button"
                        disabled={!pressionAir.verifie}
                        onClick={() =>
                          setPressionAir({ ...pressionAir, normal: false })
                        }
                        className={`px-3 py-1 rounded font-medium text-sm ${
                          pressionAir.normal === false
                            ? 'bg-industrial-red text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } disabled:opacity-50`}
                      >
                        NON
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Vitesse ligne */}
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-2 font-medium text-gray-900">
                    Vitesse ligne (pots/min)
                  </td>
                  <td className="py-4 px-2 text-center">
                    <input
                      type="checkbox"
                      checked={vitesseLigne.verifie}
                      onChange={(e) =>
                        setVitesseLigne({
                          ...vitesseLigne,
                          verifie: e.target.checked,
                        })
                      }
                      className="w-5 h-5 rounded border-gray-300 text-industrial-blue"
                    />
                  </td>
                  <td className="py-4 px-2">
                    <input
                      type="number"
                      value={vitesseLigne.valeur || ''}
                      onChange={(e) =>
                        setVitesseLigne({
                          ...vitesseLigne,
                          valeur: parseInt(e.target.value) || undefined,
                        })
                      }
                      disabled={!vitesseLigne.verifie}
                      className="w-full px-3 py-2 border border-gray-300 rounded text-center disabled:bg-gray-100"
                      placeholder="120"
                    />
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        disabled={!vitesseLigne.verifie}
                        onClick={() =>
                          setVitesseLigne({ ...vitesseLigne, normal: true })
                        }
                        className={`px-3 py-1 rounded font-medium text-sm ${
                          vitesseLigne.normal === true
                            ? 'bg-industrial-green text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } disabled:opacity-50`}
                      >
                        OUI
                      </button>
                      <button
                        type="button"
                        disabled={!vitesseLigne.verifie}
                        onClick={() =>
                          setVitesseLigne({ ...vitesseLigne, normal: false })
                        }
                        className={`px-3 py-1 rounded font-medium text-sm ${
                          vitesseLigne.normal === false
                            ? 'bg-industrial-red text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } disabled:opacity-50`}
                      >
                        NON
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Niveau trémie */}
                <tr>
                  <td className="py-4 px-2 font-medium text-gray-900">
                    Niveau trémie
                  </td>
                  <td className="py-4 px-2 text-center">
                    <input
                      type="checkbox"
                      checked={niveauTremie.verifie}
                      onChange={(e) =>
                        setNiveauTremie({
                          ...niveauTremie,
                          verifie: e.target.checked,
                        })
                      }
                      className="w-5 h-5 rounded border-gray-300 text-industrial-blue"
                    />
                  </td>
                  <td className="py-4 px-2 text-center text-gray-500 text-sm">
                    Visuel uniquement
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        disabled={!niveauTremie.verifie}
                        onClick={() =>
                          setNiveauTremie({ ...niveauTremie, normal: true })
                        }
                        className={`px-3 py-1 rounded font-medium text-sm ${
                          niveauTremie.normal === true
                            ? 'bg-industrial-green text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } disabled:opacity-50`}
                      >
                        OUI
                      </button>
                      <button
                        type="button"
                        disabled={!niveauTremie.verifie}
                        onClick={() =>
                          setNiveauTremie({ ...niveauTremie, normal: false })
                        }
                        className={`px-3 py-1 rounded font-medium text-sm ${
                          niveauTremie.normal === false
                            ? 'bg-industrial-red text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } disabled:opacity-50`}
                      >
                        NON
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Champ anomalie détectée (si au moins un NON) */}
        {hasAnomalie && !aucuneVerification && (
          <div className="card bg-red-50 border-2 border-industrial-red">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Anomalie(s) détectée(s) - Précisez
            </label>
            <textarea
              value={anomalieDetectee}
              onChange={(e) => setAnomalieDetectee(e.target.value)}
              placeholder="Décrivez l'anomalie observée..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-industrial-red resize-none"
              rows={3}
              maxLength={200}
            />
            <p className="text-xs text-gray-600 mt-1">
              {anomalieDetectee.length}/200
            </p>
          </div>
        )}
      </div>
    </WizardLayout>
  );
};
