# PWA Qualification de Panne - Yoplait Arcil YBM

Application web progressive (PWA) pour la qualification rapide des pannes sur la ligne de production Arcil YBM de l'usine Yoplait.

## 🎯 Objectif

Permettre aux opérateurs pilotes de qualifier une panne en **moins de 2 minutes** avec une interface guidée, générant automatiquement une fiche maintenance structurée pour accélérer l'intervention.

## ✨ Fonctionnalités

### Interface Wizard en 8 étapes

1. **Accueil** - Identification (nom pilote, date/heure auto-remplies)
2. **État machine** - Sélection de l'état (arrêtée / non-conforme / ralentie) avec calcul automatique du niveau d'urgence
3. **Type de problème** - Classification du problème principal (défaut qualité, bourrage, alarme, etc.)
4. **Zone machine** - Localisation sur les 4 zones de la ligne (Alimentation / Remplissage / Operculage / Sortie)
5. **Observation défaut** (conditionnel) - Détails visuels si défaut qualité pot
6. **Paramètres machine** - Saisie des vérifications effectuées (température, pression, vitesse, niveau trémie)
7. **Actions tentées** - Liste des actions de dépannage réalisées et leur résultat
8. **Complément** - Photo, durée du problème, contexte, commentaire libre
9. **Synthèse** - Récapitulatif avec suggestions IA et exports (PDF/JSON)

### Fonctionnalités techniques

- ✅ **Sauvegarde automatique** dans localStorage (reprise en cas de fermeture navigateur)
- ✅ **Validation formulaire** temps réel avec messages d'erreur contextuels
- ✅ **Export PDF** - Fiche maintenance professionnelle prête à imprimer
- ✅ **Export JSON** - Données structurées pour intégration SAP future
- ✅ **Suggestions IA** - Causes probables et actions recommandées (simulation POC)
- ✅ **Mode PWA** - Installation sur écran d'accueil, fonctionnement offline
- ✅ **Responsive design** - Optimisé PC fixe et téléphone professionnel

## 🛠️ Stack Technique

### Frontend
- **React 18** avec TypeScript
- **Vite** - Build tool ultra-rapide
- **TailwindCSS** - Styling avec design system industriel
- **React Router** - Navigation multi-pages
- **Zustand** - State management léger avec persistance
- **Lucide React** - Bibliothèque d'icônes
- **jsPDF** - Génération de PDF côté client

### PWA
- **Vite PWA Plugin** - Génération automatique du service worker
- **Workbox** - Stratégies de cache pour mode offline

## 📦 Installation

### Prérequis
- Node.js >= 18.x
- npm >= 9.x

### Installation des dépendances

```bash
cd pwa-qualification
npm install
```

## 🚀 Commandes

### Développement

Lancer le serveur de développement avec hot reload :

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

### Build Production

Compiler l'application pour la production :

```bash
npm run build
```

Les fichiers optimisés seront dans le dossier `dist/`

### Prévisualiser le build

Tester le build de production localement :

```bash
npm run preview
```

### Linter

Vérifier la qualité du code :

```bash
npm run lint
```

## 📁 Architecture du Projet

```
pwa-qualification/
├── public/                 # Assets statiques
├── src/
│   ├── components/        # Composants React réutilisables
│   │   ├── common/       # Composants communs (badges, etc.)
│   │   └── layout/       # Composants de layout (Stepper, WizardLayout)
│   ├── pages/            # Pages du wizard (Step0 à Step7, Summary)
│   ├── store/            # Store Zustand pour state management
│   ├── types/            # Types TypeScript
│   ├── utils/            # Utilitaires (exports, IA)
│   ├── App.tsx           # Composant principal avec routing
│   ├── main.tsx          # Point d'entrée
│   └── index.css         # Styles globaux Tailwind
├── dist/                  # Build de production (généré)
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🎨 Design System

### Couleurs

```typescript
industrial: {
  blue: '#2563eb',    // Primaire
  red: '#dc2626',     // Urgence HAUTE
  orange: '#f97316',  // Urgence MOYENNE
  yellow: '#eab308',  // Urgence BASSE
  green: '#16a34a',   // Succès
  gray: '#6b7280',    // Neutre
}
```

### Composants CSS personnalisés

- `.btn-primary` - Bouton principal bleu
- `.btn-secondary` - Bouton secondaire gris
- `.badge-haute` / `.badge-moyenne` / `.badge-basse` - Badges d'urgence
- `.card` - Carte avec ombre et bordure
- `.input-text` - Input texte stylisé

## 📊 Gestion des Données

### Structure des données

Les données de qualification sont stockées dans le store Zustand et persistées dans localStorage avec la clé `qualification-storage`.

Structure principale (voir `src/types/qualification.ts`) :

```typescript
interface QualificationData {
  // Étape 0
  date: string;
  heure: string;
  nom_pilote: string;

  // Étape 1
  etat_machine: EtatMachine;
  niveau_urgence: UrgenceLevel;

  // Étapes 2-7
  // ... (voir types complets)

  // Métadonnées
  id: string;
  timestamp: string;
  suggestions_ia: SuggestionsIA;
}
```

### Export PDF

Le PDF généré contient :
- En-tête avec ID et badge urgence
- Résumé du problème
- Paramètres vérifiés (température, pression, etc.)
- Actions tentées et résultat
- Suggestions IA avec causes probables
- Pied de page avec horodatage

### Export JSON

Format structuré pour intégration future avec SAP :
```json
{
  "id": "YBM-20251029-001",
  "timestamp": "2025-10-29T14:35:00Z",
  "machine": "Arcil YBM",
  "urgence": "HAUTE",
  "pilote": "Jean Dupont",
  "etat_machine": "arretee",
  "type_probleme": "defaut_qualite_pot",
  "zone": "operculage"
}
```

## 🤖 Système de Suggestions IA (POC)

Le fichier `src/utils/aiSuggestions.ts` contient la logique de simulation d'IA qui génère des suggestions basées sur :

- **Zone + Type de problème** : Ex: Operculage + Défaut qualité → "Problème tirage opercule"
- **Code alarme** : Renvoi vers manuel technique
- **Paramètres anormaux** : Ex: Pression basse → "Vérifier circuit pneumatique"
- **Type spécifique** : Ex: Bruit anormal → "Roulement défectueux"

Dans une version de production, cette logique serait remplacée par un appel à une API d'IA entraînée sur les 245 OT SAP historiques.

## 🧪 Scénarios de Test

### Scénario 1 : Machine arrêtée - Défaut qualité opercule

1. Nom pilote : "Jean Dupont"
2. État : Machine arrêtée → Urgence HAUTE
3. Type : Défaut qualité pot
4. Zone : Operculage
5. Observation : Côté droit, "Opercule mal soudé"
6. Paramètres : Température 85°C OK, Pression 6.0 bars OK
7. Actions : Redémarrage → Problème persiste
8. Durée : 45 minutes
9. Synthèse : Causes suggérées + Export PDF/JSON

### Scénario 2 : Alarme affichée - Code E042

1. Nom pilote : "Marie Martin"
2. État : Machine arrêtée → Urgence HAUTE
3. Type : Alarme affichée, Code "E042"
4. Zone : Remplissage
5. Paramètres : Aucune vérification
6. Actions : Aucune action
7. Durée : 10 minutes, Contexte : Début de poste
8. Synthèse : Référence manuel technique

### Scénario 3 : Pression air anormale

1. Nom pilote : "Pierre Dubois"
2. État : Machine ralentie → Urgence MOYENNE
3. Type : Problème cadence/vitesse
4. Zone : Inconnu/Multiple
5. Paramètres : Pression air 4.2 bars ANORMAL (nominal 6 bars)
6. Actions : Vérification paramètres → Problème persiste
7. Durée : 1 heure
8. Synthèse : Suggestion "Vérifier circuit pneumatique"

## 📱 Installation PWA

### Sur PC (Chrome/Edge)

1. Ouvrir l'application dans le navigateur
2. Cliquer sur l'icône "Installer" dans la barre d'adresse
3. Confirmer l'installation
4. L'application apparaît comme une application native

### Sur Mobile (Android/iOS)

1. Ouvrir dans Chrome/Safari
2. Menu ⋮ → "Ajouter à l'écran d'accueil"
3. L'application fonctionne en mode standalone

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Netlify

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Autre hébergeur

1. Build : `npm run build`
2. Uploader le contenu du dossier `dist/`
3. Configurer le serveur pour servir `index.html` sur toutes les routes (SPA)

## 📈 Performance

### Objectifs (Lighthouse)

- Performance : > 90
- Accessibilité : > 90
- Best Practices : > 90
- SEO : > 80
- PWA : ✓ Installable

### Optimisations

- Code splitting automatique (Vite)
- Images optimisées
- Service Worker avec cache stratégique
- Lazy loading des pages
- TailwindCSS purge des classes inutilisées

## 🔒 Sécurité

- ✅ Validation côté client (React Hook Form + Zod)
- ✅ Pas de données sensibles stockées (localStorage seulement)
- ✅ Exports locaux (PDF/JSON générés côté client)
- ⚠️ **Note** : Version POC sans authentification ni backend

Pour production :
- Ajouter authentification (JWT, OAuth)
- Backend sécurisé avec validation serveur
- Chiffrement des données en transit (HTTPS)
- Audit de sécurité complet

## 📝 Évolutions Futures (Hors Scope POC)

### Phase 2 - Intégration Backend

- [ ] API REST pour création automatique OT SAP
- [ ] Base de données pour historique qualifications
- [ ] Authentification utilisateurs (SSO Yoplait)
- [ ] Notifications push vers équipe maintenance

### Phase 3 - IA Avancée

- [ ] Entraînement modèle IA sur 245 OT SAP réels
- [ ] Prédiction causes probables avec score de confiance
- [ ] Recommandations pièces détachées
- [ ] Analyse tendances pannes récurrentes

### Phase 4 - Fonctionnalités Avancées

- [ ] Module photo avec annotations (flèches, zones)
- [ ] Mode vocal pour saisie mains-libres
- [ ] Dashboard analytics pour maintenance
- [ ] Mode offline complet avec synchronisation différée
- [ ] Support multi-lignes (autres lignes de production)

## 🐛 Dépannage

### Le build échoue

```bash
# Nettoyer le cache
rm -rf node_modules package-lock.json dist
npm install
npm run build
```

### L'application ne se charge pas

1. Vérifier la console navigateur (F12)
2. Vider le cache et les cookies
3. Désinstaller et réinstaller la PWA

### Les données sont perdues

1. Vérifier que localStorage n'est pas désactivé
2. Éviter le mode navigation privée
3. Les données sont dans la clé `qualification-storage`

## 📄 Licence

Propriété de Yoplait - Usage interne uniquement

---

**Développé pour Yoplait - Ligne Arcil YBM**
Version POC 1.0 - Octobre 2025
