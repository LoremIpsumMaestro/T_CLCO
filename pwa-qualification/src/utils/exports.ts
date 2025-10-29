import { jsPDF } from 'jspdf';
import type { QualificationData } from '../types/qualification';

/**
 * Labels pour l'affichage
 */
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
  contexte: {
    changement_produit: 'Changement de produit',
    debut_poste: 'Début de poste',
    inconnu: 'Inconnu',
  },
};

/**
 * Exporte les données en JSON structuré
 */
export function exportJSON(data: QualificationData): string {
  const jsonData = {
    id: data.id,
    timestamp: data.timestamp,
    machine: 'Arcil YBM',
    urgence: data.niveau_urgence,
    pilote: data.nom_pilote,
    date: data.date,
    heure: data.heure,
    etat_machine: data.etat_machine,
    type_probleme: data.type_probleme,
    code_alarme: data.code_alarme,
    zone: data.zone_machine,
    observation: data.observation_defaut,
    parametres: {
      temperature: data.parametres.temperature,
      pression: data.parametres.pression_air,
      vitesse: data.parametres.vitesse_ligne,
      niveau_tremie: data.parametres.niveau_tremie,
      anomalie: data.parametres.anomalie_detectee,
    },
    actions: {
      liste: Object.entries(data.actions)
        .filter(([key, value]) => value === true && key !== 'resultat')
        .map(([key]) => key),
      resultat: data.actions.resultat,
    },
    duree_probleme: data.duree_probleme,
    contexte_demarrage: data.contexte_demarrage,
    photo_disponible: data.photo.disponible,
    commentaire: data.commentaire_libre,
    suggestions_ia: data.suggestions_ia,
  };

  return JSON.stringify(jsonData, null, 2);
}

/**
 * Télécharge le JSON
 */
export function downloadJSON(data: QualificationData) {
  const jsonString = exportJSON(data);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `qualification-${data.id}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Génère et télécharge le PDF de la fiche maintenance
 */
export function generatePDF(data: QualificationData) {
  const doc = new jsPDF();
  let y = 20;
  const lineHeight = 7;
  const pageWidth = doc.internal.pageSize.getWidth();

  // Helper pour ajouter du texte
  const addText = (text: string, x = 20, bold = false) => {
    if (bold) {
      doc.setFont('helvetica', 'bold');
    } else {
      doc.setFont('helvetica', 'normal');
    }
    doc.text(text, x, y);
    y += lineHeight;
  };

  const addSection = (title: string) => {
    y += 3;
    doc.setFillColor(229, 231, 235);
    doc.rect(10, y - 5, pageWidth - 20, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(title, 15, y);
    y += lineHeight + 2;
    doc.setFontSize(10);
  };

  // En-tête
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('QUALIFICATION PANNE - ARCIL YBM', 20, y);
  y += 10;

  // Badge urgence
  const urgenceBgColor: [number, number, number] =
    data.niveau_urgence === 'HAUTE'
      ? [220, 38, 38]
      : data.niveau_urgence === 'MOYENNE'
      ? [249, 115, 22]
      : [234, 179, 8];
  doc.setFillColor(urgenceBgColor[0], urgenceBgColor[1], urgenceBgColor[2]);
  doc.roundedRect(20, y - 5, 50, 8, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(`URGENCE ${data.niveau_urgence}`, 25, y);
  doc.setTextColor(0, 0, 0);
  y += 12;

  // Informations générales
  doc.setFontSize(10);
  addText(`ID: ${data.id}`, 20, true);
  addText(`Date: ${new Date(data.date).toLocaleDateString('fr-FR')} - ${data.heure}`);
  addText(`Pilote: ${data.nom_pilote}`, 20, true);
  y += 2;

  // Section PROBLÈME
  addSection('PROBLÈME');
  addText(`État machine: ${LABELS.etat_machine[data.etat_machine!]}`);
  addText(`Type: ${LABELS.type_probleme[data.type_probleme!]}`);
  if (data.code_alarme) {
    addText(`Code alarme: ${data.code_alarme}`);
  }
  addText(`Zone: ${LABELS.zone_machine[data.zone_machine!]}`);
  if (data.observation_defaut) {
    addText(`Observation: ${data.observation_defaut.description}`);
  }

  // Section PARAMÈTRES
  addSection('PARAMÈTRES VÉRIFIÉS');
  if (data.parametres.aucune_verification) {
    addText('Aucune vérification effectuée');
  } else {
    if (data.parametres.temperature.verifie) {
      addText(
        `✓ Température: ${data.parametres.temperature.valeur}°C [${
          data.parametres.temperature.normal ? 'OK' : 'ANORMAL'
        }]`
      );
    }
    if (data.parametres.pression_air.verifie) {
      addText(
        `✓ Pression: ${data.parametres.pression_air.valeur} bars [${
          data.parametres.pression_air.normal ? 'OK' : 'ANORMAL'
        }]`
      );
    }
    if (data.parametres.vitesse_ligne.verifie) {
      addText(
        `✓ Vitesse: ${data.parametres.vitesse_ligne.valeur} pots/min [${
          data.parametres.vitesse_ligne.normal ? 'OK' : 'ANORMAL'
        }]`
      );
    }
    if (data.parametres.niveau_tremie.verifie) {
      addText(
        `✓ Niveau trémie: [${data.parametres.niveau_tremie.normal ? 'OK' : 'BAS'}]`
      );
    }
    if (data.parametres.anomalie_detectee) {
      addText(`Anomalie: ${data.parametres.anomalie_detectee}`);
    }
  }

  // Section ACTIONS
  addSection('ACTIONS TENTÉES');
  const actionsLabels = {
    aucune: 'Aucune action',
    redemarrage: 'Redémarrage machine',
    verification_ajustement: 'Vérification/ajustement paramètres',
    nettoyage_degagement: 'Nettoyage/dégagement zone',
    autre: data.actions.autre_precision
      ? `Autre: ${data.actions.autre_precision}`
      : 'Autre',
  };

  Object.entries(data.actions).forEach(([key, value]) => {
    if (value === true && key !== 'resultat') {
      addText(`• ${actionsLabels[key as keyof typeof actionsLabels]}`);
    }
  });

  if (data.actions.resultat) {
    const resultatLabels = {
      resolu_temporairement: 'Problème résolu temporairement',
      persiste: 'Problème persiste',
      non_applicable: 'Non applicable',
    };
    addText(`Résultat: ${resultatLabels[data.actions.resultat]}`, 20, true);
  }

  // Section SUGGESTIONS IA
  if (data.suggestions_ia) {
    addSection('SUGGESTIONS IA');
    addText('Causes probables:', 20, true);
    data.suggestions_ia.causes.forEach((cause, index) => {
      addText(`${index + 1}. ${cause}`);
    });
    if (data.suggestions_ia.action_recommandee_maintenance) {
      y += 2;
      addText('Action recommandée:', 20, true);
      addText(`${data.suggestions_ia.action_recommandee_maintenance}`);
    }
  }

  // Pied de page
  y = doc.internal.pageSize.getHeight() - 20;
  doc.setFontSize(8);
  doc.setTextColor(128, 128, 128);
  doc.text(
    `Généré le ${new Date().toLocaleString('fr-FR')} - Qualification Panne Yoplait`,
    20,
    y
  );

  // Télécharger
  doc.save(`fiche-maintenance-${data.id}.pdf`);
}
