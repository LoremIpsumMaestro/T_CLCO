import type { QualificationData, SuggestionsIA } from '../types/qualification';

/**
 * Génère des suggestions IA basées sur les données de qualification
 * (Simulation pour le POC - sera remplacé par une vraie IA avec l'historique SAP)
 */
export function generateAISuggestions(data: QualificationData): SuggestionsIA {
  const causes: string[] = [];
  let action_recommandee_pilote: string | undefined;
  let action_recommandee_maintenance: string | undefined;

  // Logique basée sur la zone et le type de problème
  if (data.zone_machine === 'operculage' && data.observation_defaut) {
    if (
      data.observation_defaut.positions.includes('cote_droit') ||
      data.observation_defaut.positions.includes('cote_gauche')
    ) {
      causes.push('Problème de tirage opercule (tension bande)');
      causes.push('Désalignement tête d\'operculage');
      causes.push('Usure des galets de guidage');
      action_recommandee_maintenance =
        'Vérifier tension bande opercule et alignement de la tête';
    }
  }

  // Logique basée sur les alarmes
  if (data.type_probleme === 'alarme_affichee' && data.code_alarme) {
    causes.push(`Code alarme ${data.code_alarme} - Consulter manuel technique`);
    action_recommandee_maintenance = `Diagnostic code ${data.code_alarme} selon manuel page XX`;
  }

  // Logique basée sur les paramètres anormaux
  if (data.parametres.temperature.verifie && data.parametres.temperature.normal === false) {
    causes.push('Température hors norme - Problème thermostat ou capteur');
    action_recommandee_maintenance = 'Vérifier système de régulation thermique';
  }

  if (data.parametres.pression_air.verifie && data.parametres.pression_air.normal === false) {
    causes.push('Pression d\'air insuffisante - Fuite ou compresseur');
    action_recommandee_pilote = 'Vérifier vannes d\'air et manomètres';
    action_recommandee_maintenance = 'Contrôler circuit pneumatique';
  }

  if (data.parametres.vitesse_ligne.verifie && data.parametres.vitesse_ligne.normal === false) {
    causes.push('Vitesse ligne anormale - Problème variateur ou moteur');
    action_recommandee_maintenance = 'Vérifier variateur de fréquence et moteur';
  }

  if (data.parametres.niveau_tremie.verifie && data.parametres.niveau_tremie.normal === false) {
    causes.push('Niveau trémie bas - Problème approvisionnement');
    action_recommandee_pilote = 'Vérifier alimentation produit et vannes';
  }

  // Logique basée sur le type de problème
  if (data.type_probleme === 'bourrage_machine') {
    causes.push('Bourrage récurrent - Vérifier espacement convoyeurs');
    causes.push('Défaut synchronisation zones');
    action_recommandee_maintenance = 'Nettoyer et régler espacements convoyeurs';
  }

  if (data.type_probleme === 'bruit_anormal') {
    causes.push('Roulement défectueux ou désalignement mécanique');
    causes.push('Desserrage fixations ou usure pièces mobiles');
    action_recommandee_maintenance = 'Inspection mécanique complète zone concernée';
  }

  if (data.type_probleme === 'probleme_cadence') {
    causes.push('Perte de cadence - Vérifier vitesse ligne et synchronisation');
    causes.push('Problème capteurs ou automate');
    action_recommandee_maintenance = 'Diagnostic électrique et automate';
  }

  // Si aucune cause identifiée, suggestions génériques
  if (causes.length === 0) {
    causes.push('Diagnostic sur site nécessaire');
    causes.push('Vérifier historique pannes similaires');
    action_recommandee_maintenance = 'Inspection complète zone ' + data.zone_machine;
  }

  // Compléter avec une 3ème cause si nécessaire
  if (causes.length < 3) {
    causes.push('Consulter historique SAP pour pannes similaires');
  }

  // OT similaires fictifs
  const ot_similaires = ['OT-2024-1523', 'OT-2024-1487', 'OT-2024-1401'];

  return {
    causes: causes.slice(0, 3),
    action_recommandee_pilote,
    action_recommandee_maintenance,
    ot_similaires,
  };
}

/**
 * Génère un ID unique pour la qualification
 */
export function generateQualificationId(): string {
  const now = new Date();
  const date = now.toISOString().split('T')[0].replace(/-/g, '');
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0');
  return `YBM-${date}-${random}`;
}

/**
 * Génère le timestamp de soumission
 */
export function generateTimestamp(): string {
  return new Date().toISOString();
}
