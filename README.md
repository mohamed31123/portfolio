# Mohamed Eddinari — Portfolio

Portfolio professionnel React + Vite. Design dark premium avec navigation multi-pages.

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm run dev
# → http://localhost:5173

# 3. Build pour production
npm run build

# 4. Prévisualiser le build
npm run preview
```

## 📁 Structure

```
src/
├── data/
│   └── profile.js        ← Toutes vos données (modifier ici)
├── pages/
│   ├── Home.jsx          ← Hero + Skills + Certifications
│   ├── Projects.jsx      ← Projets académiques
│   ├── About.jsx         ← Parcours + Formation
│   └── Contact.jsx       ← Formulaire de contact
├── components/
│   ├── Navbar.jsx
│   └── Footer.jsx
└── index.css             ← Variables globales
```

## ✏️ Personnalisation

Modifiez uniquement `src/data/profile.js` pour mettre à jour :
- Informations personnelles
- Compétences
- Projets
- Formation
- Certifications

## 🌐 Déploiement sur Vercel

### Option 1 — Via GitHub (recommandé)

```bash
git init
git add .
git commit -m "feat: portfolio initial"
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/portfolio.git
git push -u origin main
```

Ensuite sur [vercel.com](https://vercel.com) :
1. **New Project** → importer le repo GitHub
2. Framework : **Vite** (auto-détecté)
3. Build Command : `npm run build`
4. Output Directory : `dist`
5. **Deploy** ✓

### Option 2 — Vercel CLI

```bash
npm i -g vercel
vercel
```

## 📧 Activer le formulaire de contact

Dans `src/pages/Contact.jsx`, remplacez le `setTimeout` par :

**Formspree (gratuit)** :
```js
const res = await fetch('https://formspree.io/f/VOTRE_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
if (res.ok) setStatus('sent')
else setStatus('error')
```
