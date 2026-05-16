# Portfolio de Mohamed Aziz Essid

Projet statique en HTML, CSS et JavaScript vanilla, concu pour etre heberge tel quel sur n'importe quel service statique.
Cette version du site est construite comme une vitrine de projets, avec un hero plus editorial, une selection de projets phares, un catalogue filtre et un contexte plus compact sur le parcours.
Le site propose aussi deux versions linguistiques reliees par un switch `FR / EN` :

- `index.html` : version francaise
- `index-en.html` : version anglaise

## Structure

- `index.html` : structure semantique de la page
- `styles.css` : design responsive, themes clair/sombre et styles impression
- `script.js` : interactions (navigation, sections repliables, filtre projets, copie email, impression)
- `assets/` : photo de profil et CV PDF

## Lancer en local

Depuis `C:\Users\essidmedaziz\Documents\New project 5` :

```powershell
python -m http.server 8000
```

Puis ouvrez :

- `http://localhost:8000`

Vous pouvez aussi ouvrir directement `index.html`, mais un petit serveur local est preferable pour simuler un hebergement classique.

## Mise en production

Il n'y a pas d'etape de build. Deployez simplement ces fichiers sur un hebergement statique :

- GitHub Pages
- Netlify
- Vercel en mode statique
- Tout serveur web classique

## Deploiement sur Google avec Firebase Hosting

Le projet contient deja un fichier `firebase.json` adapte a un site statique.

### 1. Installer le CLI Firebase

```powershell
npm install -g firebase-tools
```

### 2. Se connecter a Firebase

```powershell
firebase login
```

### 3. Creer ou choisir un projet Firebase

Si tu as deja un projet :

```powershell
firebase use --add
```

Sinon, cree d'abord un projet dans Firebase Console, puis associe-le ici.

### 4. Deployer le portfolio

```powershell
firebase deploy --only hosting
```

Si tu veux deployer vers un projet precis sans association prealable :

```powershell
firebase deploy --only hosting --project TON_PROJECT_ID
```

### Resultat

Firebase te retournera une URL du type :

- `https://ton-project-id.web.app`
- `https://ton-project-id.firebaseapp.com`

## Fonctionnalites incluses

- navigation fluide avec mise en avant de la section active
- hero centre sur les projets et section de selection
- sections repliables
- filtre interactif pour les projets
- telechargement du CV PDF
- mode clair / sombre memorise localement
- bouton d'impression avec styles adaptes
- balisage accessible avec libelles et attributs ARIA
