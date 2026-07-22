# Guide d'Installation Manuel

## ⚠️ Installation des Dépendances

Les commandes npm ne semblent pas fonctionner correctement dans l'environnement actuel. Voici les étapes pour installer manuellement les dépendances :

### Option 1: Via npm (Recommandé)

Ouvrez un terminal dans le dossier du projet et exécutez :

```bash
cd c:\Users\Pc.Dell\Documents\Portfolio
npm install
```

Si cela ne fonctionne pas, essayez :

```bash
npm install --legacy-peer-deps
```

### Option 2: Via yarn

Si npm ne fonctionne pas, installez yarn et utilisez-le :

```bash
npm install -g yarn
yarn install
```

### Option 3: Via pnpm

```bash
npm install -g pnpm
pnpm install
```

## 🚀 Lancer le Projet

Une fois les dépendances installées :

```bash
npm run dev
```

Ou avec yarn :

```bash
yarn dev
```

Le portfolio sera accessible sur : **http://localhost:3000**

## 🔧 Vérification de l'Installation

Après l'installation, vérifiez que le dossier `node_modules` a été créé :

```bash
dir node_modules
```

## 📋 Dépendances Requises

Le fichier `package.json` contient toutes les dépendances nécessaires :

- **next**: 14.2.5
- **react**: ^18.3.1
- **react-dom**: ^18.3.1
- **lucide-react**: ^0.400.0
- **class-variance-authority**: ^0.7.0
- **clsx**: ^2.1.1
- **tailwind-merge**: ^2.4.0
- **framer-motion**: ^11.3.19
- **react-intersection-observer**: ^9.10.3

## 🐛 Dépannage

### Problème: npm ne fonctionne pas

1. Vérifiez que Node.js est installé :
   ```bash
   node --version
   npm --version
   ```

2. Si Node.js n'est pas installé, téléchargez-le depuis : https://nodejs.org/

3. Réinstallez npm :
   ```bash
   npm install -g npm@latest
   ```

### Problème: Erreurs de dépendances

Essayez de nettoyer le cache npm :
```bash
npm cache clean --force
npm install
```

### Problème: Erreurs TypeScript

Après l'installation, les erreurs TypeScript devraient disparaître automatiquement. Si elles persistent :

```bash
npm run build
```

## 📝 Prochaines Étapes

Une fois le projet lancé avec succès :

1. **Personnalisez votre nom** dans `src/components/Hero.tsx`
2. **Ajoutez vos projets réels** dans `src/components/Projects.tsx`
3. **Modifiez les liens** (GitHub, LinkedIn, email) dans tous les composants
4. **Ajustez les compétences** selon votre expertise dans les sections Software et Data Engineering
5. **Testez le responsive** sur différents appareils
6. **Déployez** sur Vercel, Netlify ou votre plateforme préférée

## 🎯 Déploiement

### Vercel (Plus Simple)

1. Installez Vercel CLI :
   ```bash
   npm i -g vercel
   ```

2. Déployez :
   ```bash
   vercel
   ```

### GitHub Pages

1. Construisez le projet :
   ```bash
   npm run build
   ```

2. Poussez le dossier `out` sur GitHub

3. Activez GitHub Pages dans les settings du repository

---

Si vous rencontrez des problèmes lors de l'installation, n'hésitez pas à consulter la documentation officielle de Next.js : https://nextjs.org/docs
