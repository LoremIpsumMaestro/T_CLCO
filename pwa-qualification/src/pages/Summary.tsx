import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WizardLayout } from '../components/layout/WizardLayout';
import { useQualificationStore } from '../store/qualificationStore';
import { UrgenceBadge } from '../components/common/UrgenceBadge';
import { generateAISuggestions, generateQualificationId, generateTimestamp } from '../utils/aiSuggestions';
import { downloadJSON, generatePDF } from '../utils/exports';
import { Download, FileJson, Send, Edit } from 'lucide-react';

export const Summary: React.FC = () => {
  const { data, updateData, previousStep, resetData } = useQualificationStore();
  const navigate = useNavigate();

  useEffect(() => {
    // Générer les suggestions IA, l'ID et le timestamp si pas déjà fait
    if (!data.id || !data.suggestions_ia) {
      const suggestions = generateAISuggestions(data);
      const id = generateQualificationId();
      const timestamp = generateTimestamp();

      updateData({
        id,
        timestamp,
        suggestions_ia: suggestions,
      });
    }
  }, []);

  const handleTransmit = () => {
    // Dans une vraie application, ici on enverrait les données au backend/SAP
    alert(
      'Fiche transmise à la maintenance !\n\n' +
        `ID: ${data.id}\n` +
        `L'équipe maintenance a été notifiée.`
    );

    // Réinitialiser et retourner à l'accueil
    resetData();
    navigate('/');
  };

  const handleDownloadPDF = () => {
    generatePDF(data);
  };

  const handleDownloadJSON = () => {
    downloadJSON(data);
  };

  const handleEdit = () => {
    // Retourner à l'étape précédente
    previousStep();
  };

  // Labels pour affichage
  const LABELS = {
    etat_machine: {
      arretee: 'Machine arrêtée',
      non_conforme: 'Produits non-conformes',
      ralentie: 'Machine ralentie',
    },
    type_probleme: {
      defaut_qualite_pot: 'Défaut qualité pot',
      bourrage_machine: 'Bourrage machine',
      alarme_affichee: 'Alarme affichée',
      probleme_cadence: 'Problème cadence/vitesse',
      bruit_anormal: 'Bruit anormal',
      autre: 'Autre',
    },
    zone_machine: {
      alimentation_pots: 'Alimentation pots',
      remplissage: 'Remplissage',
      operculage: 'Operculage',
      sortie_evacuation: 'Sortie / Évacuation',
      inconnu_multiple: 'Inconnu / Multiple',
    },
  };

  return (
    <WizardLayout showNavigation={false}>
      <div className="space-y-6 pb-6">
        {/* En-tête avec urgence */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Synthèse de la qualification
          </h2>
          {data.niveau_urgence && (
            <div className="flex justify-center mb-2">
              <UrgenceBadge level={data.niveau_urgence} size="large" />
            </div>
          )}
          <p className="text-gray-600">ID: {data.id}</p>
        </div>

        {/* Résumé problème */}
        <div className="card bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-industrial-blue">
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            Résumé du problème
          </h3>
          <div className="space-y-2 text-gray-700">
            <p>
              <strong>État :</strong> {data.etat_machine && LABELS.etat_machine[data.etat_machine]}
            </p>
            <p>
              <strong>Type :</strong> {data.type_probleme && LABELS.type_probleme[data.type_probleme]}
              {data.code_alarme && ` (Code: ${data.code_alarme})`}
            </p>
            <p>
              <strong>Zone :</strong> {data.zone_machine && LABELS.zone_machine[data.zone_machine]}
            </p>
            {data.observation_defaut && (
              <p>
                <strong>Observation :</strong> {data.observation_defaut.description}
              </p>
            )}
            <p>
              <strong>Durée :</strong> {data.duree_probleme.valeur} {data.duree_probleme.unite}
            </p>
          </div>
        </div>

        {/* Paramètres vérifiés */}
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            Paramètres vérifiés
          </h3>
          {data.parametres.aucune_verification ? (
            <p className="text-gray-600">Aucune vérification effectuée</p>
          ) : (
            <div className="space-y-2">
              {data.parametres.temperature.verifie && (
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span>Température</span>
                  <span className="font-semibold">
                    {data.parametres.temperature.valeur}°C{' '}
                    <span
                      className={
                        data.parametres.temperature.normal
                          ? 'text-industrial-green'
                          : 'text-industrial-red'
                      }
                    >
                      [{data.parametres.temperature.normal ? 'OK' : 'ANORMAL'}]
                    </span>
                  </span>
                </div>
              )}
              {data.parametres.pression_air.verifie && (
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span>Pression air</span>
                  <span className="font-semibold">
                    {data.parametres.pression_air.valeur} bars{' '}
                    <span
                      className={
                        data.parametres.pression_air.normal
                          ? 'text-industrial-green'
                          : 'text-industrial-red'
                      }
                    >
                      [{data.parametres.pression_air.normal ? 'OK' : 'ANORMAL'}]
                    </span>
                  </span>
                </div>
              )}
              {data.parametres.vitesse_ligne.verifie && (
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span>Vitesse ligne</span>
                  <span className="font-semibold">
                    {data.parametres.vitesse_ligne.valeur} pots/min{' '}
                    <span
                      className={
                        data.parametres.vitesse_ligne.normal
                          ? 'text-industrial-green'
                          : 'text-industrial-red'
                      }
                    >
                      [{data.parametres.vitesse_ligne.normal ? 'OK' : 'ANORMAL'}]
                    </span>
                  </span>
                </div>
              )}
              {data.parametres.niveau_tremie.verifie && (
                <div className="flex justify-between items-center py-2">
                  <span>Niveau trémie</span>
                  <span
                    className={`font-semibold ${
                      data.parametres.niveau_tremie.normal
                        ? 'text-industrial-green'
                        : 'text-industrial-red'
                    }`}
                  >
                    [{data.parametres.niveau_tremie.normal ? 'OK' : 'BAS'}]
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions réalisées */}
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            Actions tentées
          </h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {data.actions.aucune && <li>Aucune action</li>}
            {data.actions.redemarrage && <li>Redémarrage machine</li>}
            {data.actions.verification_ajustement && (
              <li>Vérification/ajustement paramètres</li>
            )}
            {data.actions.nettoyage_degagement && (
              <li>Nettoyage/dégagement zone</li>
            )}
            {data.actions.autre && (
              <li>Autre: {data.actions.autre_precision}</li>
            )}
          </ul>
          {data.actions.resultat && !data.actions.aucune && (
            <p className="mt-3 font-semibold">
              Résultat:{' '}
              <span
                className={
                  data.actions.resultat === 'resolu_temporairement'
                    ? 'text-industrial-green'
                    : data.actions.resultat === 'persiste'
                    ? 'text-industrial-red'
                    : 'text-gray-600'
                }
              >
                {data.actions.resultat === 'resolu_temporairement'
                  ? 'Résolu temporairement'
                  : data.actions.resultat === 'persiste'
                  ? 'Problème persiste'
                  : 'Non applicable'}
              </span>
            </p>
          )}
        </div>

        {/* Suggestions IA */}
        {data.suggestions_ia && (
          <div className="card bg-gradient-to-r from-purple-50 to-purple-100 border-2 border-purple-400">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              🤖 Suggestions IA
            </h3>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-gray-900 mb-2">
                  Causes probables :
                </p>
                <ol className="list-decimal list-inside space-y-1 text-gray-700">
                  {data.suggestions_ia.causes.map((cause, index) => (
                    <li key={index}>{cause}</li>
                  ))}
                </ol>
              </div>

              {data.suggestions_ia.action_recommandee_pilote && (
                <div className="bg-white bg-opacity-60 p-3 rounded-lg">
                  <p className="font-semibold text-gray-900 mb-1">
                    Action recommandée (pilote) :
                  </p>
                  <p className="text-gray-700">
                    {data.suggestions_ia.action_recommandee_pilote}
                  </p>
                </div>
              )}

              {data.suggestions_ia.action_recommandee_maintenance && (
                <div className="bg-white bg-opacity-60 p-3 rounded-lg">
                  <p className="font-semibold text-gray-900 mb-1">
                    Action recommandée (maintenance) :
                  </p>
                  <p className="text-gray-700">
                    {data.suggestions_ia.action_recommandee_maintenance}
                  </p>
                </div>
              )}

              <div>
                <p className="font-semibold text-gray-900 mb-2">
                  OT similaires :
                </p>
                <div className="flex gap-2">
                  {data.suggestions_ia.ot_similaires.map((ot) => (
                    <span
                      key={ot}
                      className="px-3 py-1 bg-white rounded-full text-sm font-medium text-gray-700"
                    >
                      {ot}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-4">
          {/* Bouton principal : Transmettre */}
          <button
            onClick={handleTransmit}
            className="w-full btn-primary flex items-center justify-center gap-3 py-4 text-xl"
          >
            <Send size={24} />
            <span>TRANSMETTRE À LA MAINTENANCE</span>
          </button>

          {/* Boutons secondaires */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              onClick={handleDownloadPDF}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <Download size={20} />
              <span>Télécharger PDF</span>
            </button>

            <button
              onClick={handleDownloadJSON}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <FileJson size={20} />
              <span>Télécharger JSON</span>
            </button>

            <button
              onClick={handleEdit}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <Edit size={20} />
              <span>Modifier</span>
            </button>
          </div>
        </div>

        {/* Information */}
        <div className="bg-blue-50 border-l-4 border-industrial-blue p-4 rounded text-center">
          <p className="text-sm text-gray-700">
            Une fois transmise, la fiche sera automatiquement envoyée à l'équipe
            maintenance qui interviendra dans les plus brefs délais.
          </p>
        </div>
      </div>
    </WizardLayout>
  );
};
