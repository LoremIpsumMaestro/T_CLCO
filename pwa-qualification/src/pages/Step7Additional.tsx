import React, { useState } from 'react';
import { WizardLayout } from '../components/layout/WizardLayout';
import { useQualificationStore } from '../store/qualificationStore';
import type { ContexteDemarrage, UniteTemps } from '../types/qualification';
import { Camera, Clock } from 'lucide-react';

export const Step7Additional: React.FC = () => {
  const { data, updateData, nextStep, previousStep } = useQualificationStore();

  const [photoDisponible, setPhotoDisponible] = useState(
    data.photo.disponible
  );
  const [photoFile, setPhotoFile] = useState<File | undefined>();
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(
    data.photo.url
  );

  const [dureeValeur, setDureeValeur] = useState(data.duree_probleme.valeur);
  const [dureeUnite, setDureeUnite] = useState<UniteTemps>(
    data.duree_probleme.unite
  );

  const [contexte, setContexte] = useState<ContexteDemarrage | null>(
    data.contexte_demarrage
  );
  const [commentaire, setCommentaire] = useState(data.commentaire_libre || '');

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Vérifier la taille (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Le fichier est trop volumineux. Maximum 5 MB.');
        return;
      }

      setPhotoFile(file);
      // Créer une prévisualisation
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    updateData({
      photo: {
        disponible: photoDisponible,
        file: photoFile,
        url: photoPreview,
      },
      duree_probleme: {
        valeur: dureeValeur,
        unite: dureeUnite,
      },
      contexte_demarrage: contexte,
      commentaire_libre: commentaire.trim() || undefined,
    });
    nextStep();
  };

  const canContinue = dureeValeur > 0;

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
            Informations complémentaires
          </h2>
          <p className="text-gray-600">
            Ajoutez des détails qui aideront la maintenance
          </p>
        </div>

        {/* Photo */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Camera size={20} />
            Photo du problème
          </h3>

          <div className="space-y-3">
            {/* Toggle photo disponible */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700">
                Avez-vous une photo du problème ?
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPhotoDisponible(true)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    photoDisponible
                      ? 'bg-industrial-blue text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  OUI
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoDisponible(false);
                    setPhotoFile(undefined);
                    setPhotoPreview(undefined);
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    !photoDisponible
                      ? 'bg-gray-400 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  NON
                </button>
              </div>
            </div>

            {/* Upload photo */}
            {photoDisponible && (
              <div>
                <label className="block w-full cursor-pointer">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-industrial-blue transition-colors">
                    {photoPreview ? (
                      <div>
                        <img
                          src={photoPreview}
                          alt="Prévisualisation"
                          className="max-h-48 mx-auto rounded mb-2"
                        />
                        <p className="text-sm text-gray-600">
                          Cliquez pour changer la photo
                        </p>
                      </div>
                    ) : (
                      <div>
                        <Camera
                          size={48}
                          className="mx-auto text-gray-400 mb-2"
                        />
                        <p className="text-sm text-gray-600 mb-1">
                          Cliquez pour sélectionner une photo
                        </p>
                        <p className="text-xs text-gray-500">
                          JPG, PNG - Max 5 MB
                        </p>
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Durée du problème */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Clock size={20} />
            Durée écoulée depuis le début du problème{' '}
            <span className="text-industrial-red">*</span>
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">
                Valeur
              </label>
              <input
                type="number"
                min="0"
                value={dureeValeur}
                onChange={(e) => setDureeValeur(parseInt(e.target.value) || 0)}
                className="input-text"
                placeholder="Ex: 45"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Unité</label>
              <select
                value={dureeUnite}
                onChange={(e) => setDureeUnite(e.target.value as UniteTemps)}
                className="input-text"
              >
                <option value="minutes">Minutes</option>
                <option value="heures">Heures</option>
              </select>
            </div>
          </div>
        </div>

        {/* Contexte démarrage */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-3">
            Contexte d'apparition
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            Le problème est-il apparu dans un contexte particulier ?
          </p>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setContexte('changement_produit')}
              className={`w-full p-3 border-2 rounded-lg font-medium text-left transition-all ${
                contexte === 'changement_produit'
                  ? 'border-industrial-blue bg-blue-50 text-industrial-blue'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              Changement de produit
            </button>
            <button
              type="button"
              onClick={() => setContexte('debut_poste')}
              className={`w-full p-3 border-2 rounded-lg font-medium text-left transition-all ${
                contexte === 'debut_poste'
                  ? 'border-industrial-blue bg-blue-50 text-industrial-blue'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              Début de poste
            </button>
            <button
              type="button"
              onClick={() => setContexte('inconnu')}
              className={`w-full p-3 border-2 rounded-lg font-medium text-left transition-all ${
                contexte === 'inconnu'
                  ? 'border-gray-400 bg-gray-50 text-gray-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              Inconnu / Pas de contexte particulier
            </button>
          </div>
        </div>

        {/* Commentaire libre */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-3">
            Commentaire libre (optionnel)
          </h3>
          <textarea
            value={commentaire}
            onChange={(e) => setCommentaire(e.target.value)}
            placeholder="Ajoutez toute information supplémentaire utile..."
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-industrial-blue resize-none"
            rows={4}
            maxLength={500}
          />
          <div className="flex justify-between items-center mt-1">
            <p className="text-xs text-gray-600">
              Détails, observations, remarques...
            </p>
            <p
              className={`text-xs ${
                commentaire.length > 450
                  ? 'text-industrial-orange'
                  : 'text-gray-500'
              }`}
            >
              {commentaire.length}/500
            </p>
          </div>
        </div>
      </div>
    </WizardLayout>
  );
};
