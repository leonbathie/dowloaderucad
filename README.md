# UCAD Downloader

Application web moderne de traitement et téléchargement de documents académiques et ressources d'étude (cours, fiches TD, articles).

Inspiré de l'interface des téléchargeurs de documents en ligne (barre de lien, paste automatique, barre de progression interactive, génération directe PDF et TXT).

## 🚀 Fonctionnalités

- **Interface moderne et responsive** : optimisée pour mobile, tablette et ordinateur.
- **Collage rapide (One-click Paste)** : bouton pour coller instantanément depuis le presse-papier.
- **Animation de progression interactive** : étapes de validation d'URL, analyse et préparation.
- **Génération directe en PDF & TXT** : génération dynamique de fichiers formatés prêts au téléchargement via `pdf-lib`.
- **API REST intégrée** :
  - `POST /api/process` : analyse le lien et prépare le document.
  - `GET /api/download/:id?format=pdf|txt` : télécharge le fichier généré.

## 🛠️ Installation & Démarrage

### Prérequis
- [Node.js](https://nodejs.org/) (version 18 ou supérieure recommandée)

### Lancement

1. Installer les dépendances :
```bash
npm install
```

2. Démarrer le serveur :
```bash
npm start
```

3. Ouvrir votre navigateur sur :
```
http://localhost:3000
```

## 📁 Structure du projet

```
dowload/
├── public/
│   ├── css/
│   │   └── style.css       # Styles modernes, gradients et composants
│   ├── js/
│   │   └── app.js          # Logique d'interaction et d'animation
│   └── index.html          # Page d'accueil complète avec Hero, Features & FAQ
├── server.js               # Serveur Express & génération de documents (PDF/TXT)
├── package.json            # Configuration et dépendances
└── README.md
```
