import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { QualificationData, UrgenceLevel } from '../types/qualification';
import { initialQualificationData } from '../types/qualification';

interface QualificationStore {
  currentStep: number;
  data: QualificationData;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  updateData: (data: Partial<QualificationData>) => void;
  resetData: () => void;

  // Calcul automatique de l'urgence
  calculateUrgence: () => UrgenceLevel;

  // Génération ID unique
  generateId: () => string;
}

export const useQualificationStore = create<QualificationStore>()(
  persist(
    (set, get) => ({
      currentStep: 0,
      data: initialQualificationData,

      setStep: (step: number) => {
        set({ currentStep: step });
      },

      nextStep: () => {
        const { currentStep } = get();
        // Maximum 8 étapes (0-7) + synthèse (8)
        if (currentStep < 8) {
          set({ currentStep: currentStep + 1 });
        }
      },

      previousStep: () => {
        const { currentStep } = get();
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 });
        }
      },

      updateData: (newData: Partial<QualificationData>) => {
        set((state) => {
          const updatedData = {
            ...state.data,
            ...newData,
          };

          // Mise à jour automatique de l'urgence si l'état machine change
          if (newData.etat_machine !== undefined) {
            updatedData.niveau_urgence =
              newData.etat_machine === 'arretee' ? 'HAUTE' : 'MOYENNE';
          }

          return { data: updatedData };
        });
      },

      resetData: () => {
        set({
          currentStep: 0,
          data: {
            ...initialQualificationData,
            date: new Date().toISOString().split('T')[0],
            heure: new Date().toLocaleTimeString('fr-FR', {
              hour: '2-digit',
              minute: '2-digit'
            }),
          },
        });
      },

      calculateUrgence: (): UrgenceLevel => {
        const { data } = get();
        if (data.etat_machine === 'arretee') {
          return 'HAUTE';
        } else if (data.etat_machine === 'non_conforme') {
          return 'MOYENNE';
        } else {
          return 'BASSE';
        }
      },

      generateId: (): string => {
        const now = new Date();
        const date = now.toISOString().split('T')[0].replace(/-/g, '');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `YBM-${date}-${random}`;
      },
    }),
    {
      name: 'qualification-storage', // nom de la clé dans localStorage
      partialize: (state) => ({
        currentStep: state.currentStep,
        data: state.data
      }),
    }
  )
);
