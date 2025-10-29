import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Stepper } from './Stepper';
import { useQualificationStore } from '../../store/qualificationStore';

interface WizardLayoutProps {
  children: React.ReactNode;
  onNext?: () => void | Promise<void>;
  onPrevious?: () => void;
  canGoNext?: boolean;
  canGoPrevious?: boolean;
  showNavigation?: boolean;
  nextLabel?: string;
  isLastStep?: boolean;
}

export const WizardLayout: React.FC<WizardLayoutProps> = ({
  children,
  onNext,
  onPrevious,
  canGoNext = true,
  canGoPrevious = true,
  showNavigation = true,
  nextLabel = 'Suivant',
  isLastStep = false,
}) => {
  const { currentStep } = useQualificationStore();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleNext = async () => {
    if (onNext && canGoNext) {
      setIsLoading(true);
      try {
        await onNext();
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handlePrevious = () => {
    if (onPrevious && canGoPrevious) {
      onPrevious();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header avec logo */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Qualification Panne
              </h1>
              <p className="text-sm text-gray-600">Ligne Arcil YBM - Yoplait</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">
                {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Stepper */}
      <Stepper currentStep={currentStep} totalSteps={9} />

      {/* Contenu principal */}
      <main className="flex-1 px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>

      {/* Navigation */}
      {showNavigation && (
        <footer className="bg-white border-t border-gray-200 px-4 py-4 sticky bottom-0">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <button
              onClick={handlePrevious}
              disabled={!canGoPrevious || currentStep === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                canGoPrevious && currentStep > 0
                  ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <ChevronLeft size={20} />
              <span className="hidden sm:inline">Précédent</span>
            </button>

            <div className="text-center text-sm text-gray-500">
              <span className="hidden sm:inline">
                Sauvegarde automatique activée
              </span>
            </div>

            <button
              onClick={handleNext}
              disabled={!canGoNext || isLoading}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                canGoNext && !isLoading
                  ? 'bg-industrial-blue text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span>{isLoading ? 'Chargement...' : nextLabel}</span>
              {!isLastStep && <ChevronRight size={20} />}
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};
