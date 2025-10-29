// Types pour l'application de qualification de panne

export type UrgenceLevel = 'HAUTE' | 'MOYENNE' | 'BASSE';

export type EtatMachine = 'arretee' | 'non_conforme' | 'ralentie';

export type TypeProbleme =
  | 'defaut_qualite_pot'
  | 'bourrage_machine'
  | 'alarme_affichee'
  | 'probleme_cadence'
  | 'bruit_anormal'
  | 'autre';

export type ZoneMachine =
  | 'alimentation_pots'
  | 'remplissage'
  | 'operculage'
  | 'sortie_evacuation'
  | 'inconnu_multiple';

export type PositionDefaut =
  | 'cote_gauche'
  | 'cote_droit'
  | 'avant'
  | 'arriere'
  | 'dessus_opercule'
  | 'partout_aleatoire';

export type ResultatActions =
  | 'resolu_temporairement'
  | 'persiste'
  | 'non_applicable';

export type UniteTemps = 'minutes' | 'heures';

export type ContexteDemarrage =
  | 'changement_produit'
  | 'debut_poste'
  | 'inconnu';

export interface ParametreMachine {
  verifie: boolean;
  valeur?: number;
  normal?: boolean;
}

export interface ObservationDefaut {
  positions: PositionDefaut[];
  description: string;
}

export interface ActionsRealisees {
  aucune: boolean;
  redemarrage: boolean;
  verification_ajustement: boolean;
  nettoyage_degagement: boolean;
  autre: boolean;
  autre_precision?: string;
  resultat: ResultatActions | null;
}

export interface Photo {
  disponible: boolean;
  file?: File;
  url?: string;
}

export interface SuggestionsIA {
  causes: string[];
  action_recommandee_pilote?: string;
  action_recommandee_maintenance?: string;
  ot_similaires: string[];
}

export interface QualificationData {
  // Étape 0 - Informations de base
  date: string;
  heure: string;
  nom_pilote: string;

  // Étape 1 - État machine
  etat_machine: EtatMachine | null;
  niveau_urgence: UrgenceLevel | null;

  // Étape 2 - Type de problème
  type_probleme: TypeProbleme | null;
  code_alarme?: string;
  precision_autre?: string;

  // Étape 3 - Zone machine
  zone_machine: ZoneMachine | null;

  // Étape 4 - Observation défaut (conditionnel)
  observation_defaut?: ObservationDefaut;

  // Étape 5 - Paramètres machine
  parametres: {
    temperature: ParametreMachine;
    pression_air: ParametreMachine;
    vitesse_ligne: ParametreMachine;
    niveau_tremie: ParametreMachine;
    aucune_verification: boolean;
    anomalie_detectee?: string;
  };

  // Étape 6 - Actions tentées
  actions: ActionsRealisees;

  // Étape 7 - Complément
  photo: Photo;
  duree_probleme: {
    valeur: number;
    unite: UniteTemps;
  };
  contexte_demarrage: ContexteDemarrage | null;
  commentaire_libre?: string;

  // Métadonnées
  id?: string;
  timestamp?: string;
  suggestions_ia?: SuggestionsIA;
}

// État initial pour les nouvelles qualifications
export const initialQualificationData: QualificationData = {
  date: new Date().toISOString().split('T')[0],
  heure: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
  nom_pilote: '',
  etat_machine: null,
  niveau_urgence: null,
  type_probleme: null,
  zone_machine: null,
  parametres: {
    temperature: { verifie: false },
    pression_air: { verifie: false },
    vitesse_ligne: { verifie: false },
    niveau_tremie: { verifie: false },
    aucune_verification: false,
  },
  actions: {
    aucune: false,
    redemarrage: false,
    verification_ajustement: false,
    nettoyage_degagement: false,
    autre: false,
    resultat: null,
  },
  photo: {
    disponible: false,
  },
  duree_probleme: {
    valeur: 0,
    unite: 'minutes',
  },
  contexte_demarrage: null,
};

// Liste des pilotes prédéfinis pour l'autocomplétion
export const PILOTES_PREDEFINIES = [
  'Jean Dupont',
  'Marie Martin',
  'Pierre Dubois',
  'Sophie Bernard',
  'Luc Moreau',
  'Claire Lambert',
  'Thomas Rousseau',
  'Isabelle Lefebvre',
];
