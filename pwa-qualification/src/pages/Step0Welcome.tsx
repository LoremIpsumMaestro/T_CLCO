import React, { useState, useEffect } from 'react';
import { WizardLayout } from '../components/layout/WizardLayout';
import { useQualificationStore } from '../store/qualificationStore';
import { PILOTES_PREDEFINIES } from '../types/qualification';
import { ClipboardList } from 'lucide-react';

export const Step0Welcome: React.FC = () => {
  const { data, updateData, nextStep } = useQualificationStore();
  const [nomPilote, setNomPilote] = useState(data.nom_pilote);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredPilotes, setFilteredPilotes] = useState(PILOTES_PREDEFINIES);

  useEffect(() => {
    // Mettre à jour la date et l'heure à chaque fois qu'on revient sur cette page
    updateData({
      date: new Date().toISOString().split('T')[0],
      heure: new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  }, []);

  useEffect(() => {
    // Filtrer les pilotes selon la saisie
    if (nomPilote) {
      const filtered = PILOTES_PREDEFINIES.filter((pilote) =>
        pilote.toLowerCase().includes(nomPilote.toLowerCase())
      );
      setFilteredPilotes(filtered);
    } else {
      setFilteredPilotes(PILOTES_PREDEFINIES);
    }
  }, [nomPilote]);

  const handleNext = () => {
    if (nomPilote.trim()) {
      updateData({ nom_pilote: nomPilote.trim() });
      nextStep();
    }
  };

  const handlePiloteSelect = (pilote: string) => {
    setNomPilote(pilote);
    setShowSuggestions(false);
  };

  const canContinue = nomPilote.trim().length > 0;

  return (
    <WizardLayout
      onNext={handleNext}
      canGoNext={canContinue}
      canGoPrevious={false}
    >
      <div className="space-y-6">
        {/* En-tête */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-industrial-blue rounded-full mb-4">
            <ClipboardList size={40} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Nouvelle Qualification de Panne
          </h2>
          <p className="text-lg text-gray-600">
            Ligne Arcil YBM - Production Yaourts
          </p>
        </div>

        {/* Formulaire */}
        <div className="card max-w-2xl mx-auto space-y-6">
          {/* Date et heure (pré-remplies, lecture seule) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Date
              </label>
              <input
                type="text"
                value={new Date(data.date).toLocaleDateString('fr-FR')}
                readOnly
                className="input-text bg-gray-50 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Heure
              </label>
              <input
                type="text"
                value={data.heure}
                readOnly
                className="input-text bg-gray-50 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Nom du pilote avec autocomplétion */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nom du pilote <span className="text-industrial-red">*</span>
            </label>
            <input
              type="text"
              value={nomPilote}
              onChange={(e) => setNomPilote(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="Entrez votre nom"
              className="input-text"
              autoComplete="off"
            />

            {/* Liste d'autocomplétion */}
            {showSuggestions && filteredPilotes.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                {filteredPilotes.map((pilote) => (
                  <button
                    key={pilote}
                    type="button"
                    onClick={() => handlePiloteSelect(pilote)}
                    className="w-full text-left px-4 py-2 hover:bg-industrial-blue hover:text-white transition-colors"
                  >
                    {pilote}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Message d'information */}
          <div className="bg-blue-50 border-l-4 border-industrial-blue p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Objectif :</strong> Qualifier la panne en moins de 2
              minutes pour accélérer l'intervention maintenance.
            </p>
          </div>
        </div>

        {/* Instructions */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gray-100 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              Comment ça marche ?
            </h3>
            <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
              <li>Répondez aux questions sur l'état de la machine</li>
              <li>Décrivez le problème observé</li>
              <li>Indiquez les vérifications effectuées</li>
              <li>L'application génère automatiquement la fiche maintenance</li>
            </ol>
          </div>
        </div>
      </div>
    </WizardLayout>
  );
};
