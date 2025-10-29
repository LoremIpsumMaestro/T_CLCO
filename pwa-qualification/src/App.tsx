import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useQualificationStore } from './store/qualificationStore';

// Import pages
import { Step0Welcome } from './pages/Step0Welcome';
import { Step1MachineState } from './pages/Step1MachineState';
import { Step2ProblemType } from './pages/Step2ProblemType';
import { Step3MachineZone } from './pages/Step3MachineZone';
import { Step4QualityDefect } from './pages/Step4QualityDefect';
import { Step5Parameters } from './pages/Step5Parameters';
import { Step6Actions } from './pages/Step6Actions';
import { Step7Additional } from './pages/Step7Additional';
import { Summary } from './pages/Summary';

// Composant qui gère la synchronisation entre le store et l'URL
function StepNavigator() {
  const { currentStep } = useQualificationStore();
  const navigate = useNavigate();

  useEffect(() => {
    // Mapper l'étape actuelle vers la route correspondante
    const routes = [
      '/',
      '/step1',
      '/step2',
      '/step3',
      '/step4',
      '/step5',
      '/step6',
      '/step7',
      '/summary',
    ];

    if (currentStep >= 0 && currentStep < routes.length) {
      navigate(routes[currentStep], { replace: true });
    }
  }, [currentStep, navigate]);

  return null;
}

function App() {
  return (
    <Router>
      <StepNavigator />
      <Routes>
        {/* Étape 0 - Accueil */}
        <Route path="/" element={<Step0Welcome />} />

        {/* Étape 1 - État machine */}
        <Route path="/step1" element={<Step1MachineState />} />

        {/* Étape 2 - Type de problème */}
        <Route path="/step2" element={<Step2ProblemType />} />

        {/* Étape 3 - Zone machine */}
        <Route path="/step3" element={<Step3MachineZone />} />

        {/* Étape 4 - Observation défaut qualité (conditionnel) */}
        <Route path="/step4" element={<Step4QualityDefect />} />

        {/* Étape 5 - Paramètres machine */}
        <Route path="/step5" element={<Step5Parameters />} />

        {/* Étape 6 - Actions tentées */}
        <Route path="/step6" element={<Step6Actions />} />

        {/* Étape 7 - Complément */}
        <Route path="/step7" element={<Step7Additional />} />

        {/* Synthèse finale */}
        <Route path="/summary" element={<Summary />} />

        {/* Redirection par défaut */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
